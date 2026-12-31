# Taskora API

REST API for a project and task management app, built with **Node.js, Express 5, Sequelize and MySQL**. It covers cookie-based JWT authentication, project, task and tag management, search, aggregate statistics, request validation, versioned database migrations and graceful shutdown.

**Frontend:** [taskora-front](https://github.com/moein2484/taskora-front), a Next.js client with a mock server that defines the full API contract.

> **Status:** completed as a learning project with Sequelize. No new features are planned here. See [Scope](#scope) for what is and is not included.

## Highlights

- **Authentication:** passwords hashed with bcrypt (cost 12); short-lived access token and longer-lived refresh token, both sent as `httpOnly` cookies
- **Authorization:** projects can be changed only by their owner, tasks only by their assignee
- **Validation:** every request body goes through a yup schema; unknown fields are stripped and all errors are returned together, per field
- **Relational model:** six tables with foreign keys, and a many-to-many relation between tasks and tags
- **Aggregate queries:** task and completed-task counts per user and per project, built with joins, `GROUP BY` and conditional `COUNT`
- **Migrations:** the schema is created and rolled back with `sequelize-cli`, not `sync()`
- **Fail-fast configuration:** missing or malformed environment variables stop the app at startup and are listed together
- **Safe lifecycle:** the server starts only after the database connects, and on `SIGINT`/`SIGTERM` finishes open requests before closing the connection pool
- **Central error handling:** one middleware turns validation, application and unexpected errors into consistent JSON without leaking internals

## Tech stack

| Area | Tools |
|---|---|
| Runtime | Node.js (ES modules) |
| Framework | Express 5 |
| Database | MySQL, Sequelize 6, sequelize-cli |
| Auth | jsonwebtoken, bcryptjs, cookie-parser |
| Validation | yup |

## Architecture

```mermaid
flowchart LR
    Client --> Route --> Auth[getUser middleware] --> Controller
    Controller --> Validator[yup schema]
    Controller --> Model[Sequelize model] --> DB[(MySQL)]
    Controller -. throws .-> Handler[errorHandler]
    Handler --> Client
```

```
├── server.js           Startup, graceful shutdown, process-level errors
├── app.js              Express app, middlewares and route registration
├── config.js           Validated environment configuration
├── db.js               Sequelize instance
├── routes/             URL to controller mapping
├── controllers/        Request handling and business rules
├── middlewares/        Authentication and error handling
├── validators/         yup schemas
├── models/             Sequelize models; relations are in models/index.js
├── migrations/         Versioned schema changes
├── seeders/            Sample data for development
└── utils/              AppError, JWT and password helpers
```

## Data model

```mermaid
erDiagram
    USERS ||--o{ PROJECTS : owns
    USERS |o--o{ TASKS : "is assigned"
    USERS ||--o{ COMMENTS : writes
    PROJECTS ||--o{ TASKS : contains
    TASKS ||--o{ COMMENTS : has
    TASKS ||--o{ TASK_TAGS : ""
    TAGS ||--o{ TASK_TAGS : ""

    USERS {
        int id PK
        string first_name
        string last_name
        string email UK
        string password
    }
    PROJECTS {
        int id PK
        string title
        text description
        int user_id FK
    }
    TASKS {
        int id PK
        string title
        text description
        enum status "todo, in_progress, done"
        enum priority "low, medium, high"
        date due_date
        int project_id FK
        int assignee_id FK
    }
    COMMENTS {
        int id PK
        text content
        int task_id FK
        int user_id FK
    }
    TAGS {
        int id PK
        string name UK
        string color
    }
    TASK_TAGS {
        int task_id PK, FK
        int tag_id PK, FK
    }
```

## Getting started

**Requirements:** Node.js 20 or newer and MySQL.

```bash
git clone https://github.com/moein2484/taskora.git
cd taskora
npm install
```

Create the database:

```sql
CREATE DATABASE taskora CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Set these values in `.env`:

```bash
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=taskora

# Generate each key separately:
# node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
ACCESS_TOKEN_SECRET_KEY=
REFRESH_TOKEN_SECRET_KEY=
ACCESS_TOKEN_EXPIRES_IN_SECONDS=900
REFRESH_TOKEN_EXPIRES_IN_SECONDS=604800
```

Create the tables and start the server:

```bash
npx sequelize-cli db:migrate
npm run dev
```

The API is available at `http://localhost:3000/api`.

### Sample data

```bash
npm run seed        # users, projects and tasks
npm run seed:tags   # tags
```

Sign in with `sara@taskora.test` / `Password123`. Each run of `npm run seed` deletes and recreates every `@taskora.test` user with their projects and tasks; other accounts are not touched. `npm run seed:tags` only adds missing tags.

## API

Endpoints marked 🔒 need the `accessToken` cookie, which register and login set.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account and sign in |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` 🔒 | Current user |
| POST | `/api/auth/logout` 🔒 | Clear the auth cookies |
| GET | `/api/project` 🔒 | Projects owned by the current user |
| POST | `/api/project` 🔒 | Create a project |
| PATCH | `/api/project/:projectId` 🔒 | Update a project (owner) |
| DELETE | `/api/project/:projectId` 🔒 | Delete a project and its tasks (owner) |
| GET | `/api/project/taskCount` 🔒 | Own projects with total and completed task counts |
| GET | `/api/project/projecAllDetails?search=` 🔒 | All projects with owner and task counts; optional search by title |
| GET | `/api/task/project/:projectId` 🔒 | Tasks of a project (owner) |
| POST | `/api/task` 🔒 | Create a task in an owned project |
| PATCH | `/api/task/:id` 🔒 | Update a task (assignee) |
| DELETE | `/api/task/:id` 🔒 | Delete a task (assignee) |
| GET | `/api/task?period=7` 🔒 | Own task count per due date, from today through the next `period` days (`period` is required) |
| GET | `/api/task/statistics` 🔒 | Own task count per status, plus project count |
| GET | `/api/task/backward` 🔒 | Overdue, unfinished tasks of all users, with assignee |
| GET | `/api/user/taskCount` 🔒 | All users with total and completed task counts |
| POST | `/api/tag` 🔒 | Create a tag |
| PATCH | `/api/tag/:tagId` 🔒 | Update a tag |
| DELETE | `/api/tag/:tagId` 🔒 | Delete a tag |
| POST | `/api/tag/taskTag` 🔒 | Add a tag to a task (assignee); body: `taskId`, `tagId` |

### Example

```http
POST /api/task
Content-Type: application/json

{ "title": "Design the login page", "project_id": 1, "priority": "high", "due_date": "2027-02-10" }
```

A request with an invalid body returns `400`:

```json
{
  "status": "fail",
  "message": "Validation failed",
  "errors": [{ "field": "title", "message": "عنوان حداقل ۳ کاراکتر است" }]
}
```

User-facing messages are in Persian.

## Scope

**Included**

- Authentication with JWT cookies
- Project, task and tag CRUD
- Adding tags to tasks
- Project search by title
- Task statistics and overdue tasks

**Not included**

- Refresh-token endpoint
- Comments endpoints (the table, model and validators exist)
- Pagination and sorting
- Team member list, profile editing and activity log
- Automated tests

[taskora-front/docs/API.md](https://github.com/moein2484/taskora-front/blob/main/docs/API.md) documents the full API contract the frontend was designed for, which goes beyond what this version implements.
