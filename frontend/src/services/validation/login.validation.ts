import * as yup from "yup";

export const loginSchema = yup.object({
    email: yup.string().email("Invalid Email Formate!!").required("email is required"),
    password: yup.string().required("Password is required")
})