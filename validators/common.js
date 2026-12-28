import * as yup from "yup";

export const idField = (label) =>
  yup.number().typeError(`${label} باید عدد باشد`).integer(`${label} معتبر نیست`).positive(`${label} معتبر نیست`);

// برای ویرایش: حداقل یک فیلد باید ارسال شود
export const updateObject = (fields) =>
  yup.object(fields).test(
    "not-empty",
    "حداقل یک فیلد برای ویرایش ارسال کنید",
    (value) => Object.keys(value ?? {}).length > 0
  );