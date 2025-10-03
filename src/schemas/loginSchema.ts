import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().email("Invalid email").required("Email required"),
  password: yup
    .string()
    .min(5, "Minimum 5 characters")
    .required("Password required"),
});

export type LoginFormData = yup.InferType<typeof loginSchema>;
