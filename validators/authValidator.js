import * as yup from "yup";

export const registerSchema = yup.object({
  first_name: yup
    .string()
    .trim()
    .required("نام الزامی است")
    .max(50, "نام حداکثر ۵۰ کاراکتر است"),
  last_name: yup
    .string()
    .trim()
    .required("نام خانوادگی الزامی است")
    .max(50, "نام خانوادگی حداکثر ۵۰ کاراکتر است"),
  email: yup
    .string()
    .trim()
    .lowercase()
    .required("ایمیل الزامی است")
    .email("ایمیل معتبر نیست")
    .max(255, "ایمیل حداکثر ۲۵۵ کاراکتر است"),
  password: yup
    .string()
    .required("رمز عبور الزامی است")
    .min(8, "رمز عبور حداقل ۸ کاراکتر است")
    .max(72, "رمز عبور حداکثر ۷۲ کاراکتر است"),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .lowercase()
    .required("ایمیل الزامی است")
    .email("ایمیل معتبر نیست"),
  password: yup.string().required("رمز عبور الزامی است"),
});
