import { yupResolver } from "@hookform/resolvers/yup";
import { useContext } from "react";
import { useForm } from "react-hook-form";

import { LockIcon, UserIcon } from "@/icons";
import { AuthContext } from "@/providers";
import { type LoginFormData, loginSchema } from "@/schemas";
import { useLogin } from "@/services";
import { Button, Input } from "@/ui";

import { Logo } from "../Logo";

export const LoginForm = () => {
  const { toggleAuth } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
  });
  const loginUser = useLogin();

  const onSubmit = async (data: LoginFormData) => {
    console.log("dasdsa");
    await loginUser.mutate(data, {
      onSuccess: () => {
        toggleAuth();
      },
    });
  };

  return (
    <div className="flex flex-col p-8 w-[440px] bg-white mx-4">
      <Logo />
      <h1 className="font-semibold mt-6">
        Sign in to your account to <br /> continue
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 flex flex-col gap-4"
      >
        <Input
          required
          type="email"
          {...register("email")}
          startIcon={<UserIcon />}
          placeholder="Email"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        <Input
          required
          type="password"
          {...register("password")}
          startIcon={<LockIcon />}
          placeholder="Password"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        <Button
          type="submit"
          disabled={!isValid}
          variant="outline"
          className="bg-[#1677FF] text-[#fff] cursor-pointer"
        >
          Log in
        </Button>
      </form>
    </div>
  );
};
