import type { OTPInputProps } from "input-otp";
import React from "react";

export type InputOTPProps = Omit<OTPInputProps, "render"> & {
  className?: string;
  containerClassName?: string;
};
export type InputOTPSlotProps = React.ComponentProps<"div"> & { index: number };
