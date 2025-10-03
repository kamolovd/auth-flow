import clsx from "clsx";
import { OTPInput, OTPInputContext } from "input-otp";
import React from "react";

import type { InputOTPProps, InputOTPSlotProps } from "./InputOTPTypes";

const InputOTPSlot = (props: InputOTPSlotProps) => {
  const { index, ...inputProps } = props;
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={`relative flex items-center justify-center 
                  w-[70px] h-[70px] sm:w-[46px] sm:h-[46px]
                  border-[1.5px] border-[#00000020]
                  rounded
                  transition-all duration-200 ease-in-out
                  outline-none
                  text-2xl
                  data-[active=true]:z-10
                  data-[active=true]:border-blue-500
                  data-[active=true][aria-invalid=true]:border-pink-500
                  data-[aria-invalid=true]:border-pink-500`}
      {...inputProps}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-[caret-blink_1s_step-start_infinite] bg-black h-4 w-px" />
        </div>
      )}
    </div>
  );
};

InputOTPSlot.displayName = "InputOTPSlot";

const InputOTP = (props: InputOTPProps) => {
  const { className, maxLength, containerClassName, disabled, ...inputProps } =
    props;

  return (
    <OTPInput
      maxLength={maxLength}
      className={clsx(
        "flex items-center gap-2 has-disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      containerClassName={containerClassName}
      disabled={disabled}
      {...inputProps}
    >
      <div
        className="flex items-center justify-between w-full gap-4"
        data-disabled={disabled}
        data-slot="input-otp-group"
      >
        {Array.from({ length: maxLength }).map((_, i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </div>
    </OTPInput>
  );
};

InputOTP.displayName = "InputOTP";

export { InputOTP };
