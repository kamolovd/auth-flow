import { yupResolver } from "@hookform/resolvers/yup";
import { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { ArrowLeftIcon, DoneIcon } from "@/icons";
import { AuthContext } from "@/providers";
import { type OTPFormData, otpSchema } from "@/schemas";
import { useSendOTP } from "@/services";
import { Button, InputOTP } from "@/ui";

import { Logo } from "../Logo";

export const OTPForm = () => {
  const { toggleAuth } = useContext(AuthContext);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<OTPFormData>({
    resolver: yupResolver(otpSchema),
  });

  const [isDone, setIsDone] = useState(false);

  const sendOTP = useSendOTP();

  const onSubmit = async (data: OTPFormData) => {
    sendOTP.mutate(data.otp, {
      onSuccess: () => {
        setIsDone(true);
      },
    });
  };

  return (
    <div className="relative flex flex-col p-8 w-[440px] bg-white mx-4">
      {!isDone ? (
        <>
          <button onClick={toggleAuth} className="absolute cursor-pointer">
            <ArrowLeftIcon />
          </button>
          <Logo />
          <h1 className="font-semibold mt-6">Two-Factor Authentication</h1>
          <p className="text-sm mt-2">
            Enter the 6-digit code from the Google <br /> Authenticator app
          </p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full flex flex-col mt-4"
          >
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <InputOTP {...field} maxLength={6} placeholder="Enter OTP" />
              )}
            />
            {errors.otp && (
              <p className="text-red-500 text-sm">{errors.otp.message}</p>
            )}

            <Button
              type="submit"
              disabled={!isValid}
              variant="outline"
              className="bg-[#1677FF] text-[#fff] cursor-pointer mt-4"
            >
              Get new
            </Button>
          </form>
        </>
      ) : (
        <div className="flex flex-col items-center">
          <DoneIcon className="stroke-green-500" size={50} />
          <h2 className="mt-4 font-semibold text-lg">
            Authentication Successful
          </h2>
        </div>
      )}
    </div>
  );
};
