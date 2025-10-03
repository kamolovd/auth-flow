import { useAppMutation } from "@/hooks";

import { authApi } from "./authApi";
import { LoginData } from "./authTypes";

export const useLogin = () =>
  useAppMutation({
    mutationFn: (payload: LoginData) => authApi.login(payload),
  });

export const useSendOTP = () =>
  useAppMutation({
    mutationFn: (payload: string) => authApi.sendOTP(payload),
  });
