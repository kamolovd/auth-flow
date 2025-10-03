import * as yup from "yup";

export const otpSchema = yup.object({
  otp: yup.string().min(6, "Minimum 6 characters").required("OTP required"),
});

export type OTPFormData = yup.InferType<typeof otpSchema>;
