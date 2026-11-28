import * as yup from "yup";

export const signupSchema = yup.object({
  name: yup.string().required("Name is required").min(3, "Name must be at least 3 characters"),

  email: yup.string().email("Invalid email").required("Email is required"),

  phone: yup
    .string()
    .required("Phone number is required")
    .matches(
      /^[6-9]\d{9}$/,
      "Please enter a valid 10-digit Indian mobile number"
    ),

  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(20, "Password must be at most 20 characters")
    .matches(/[A-Z]/, "At least one uppercase letter is required")
    .matches(/[a-z]/, "At least one lowercase letter is required")
    .matches(/[0-9]/, "At least one number is required")
    .matches(
      /[^A-Za-z0-9]/,
      "At least one special character is required"
    ),
});
