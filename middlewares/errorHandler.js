
const errorHandler = (err, req, res, next) => {
  // Yup Validation Error
  if (err.name === "ValidationError") {
    const errors = err.inner.length
      ? err.inner.map((error) => ({
          field: error.path,
          message: error.message,
        }))
      : [
          {
            field: err.path,
            message: err.message,
          },
        ];

    return res.status(400).json({
      status: "fail",
      message: "Validation failed",
      errors,
    });
  }

  // Custom Application Errors
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  // Unexpected Errors
  console.error(err);

  return res.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
};

export default errorHandler;
