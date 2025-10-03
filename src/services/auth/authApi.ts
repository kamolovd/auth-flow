import { toast } from "sonner";

import { errors, success } from "@/dictionaries";

import { LoginData } from "./authTypes";

export const authApi = {
  async login(data: LoginData) {
    if (data.email !== "admin@example.com") {
      toast.error(errors.USER_NOT_FOUND);
      return Promise.reject({ message: errors.USER_NOT_FOUND });
    }

    if (data.password !== "admin") {
      toast.error(errors.INVALID_PASSWORD);
      return Promise.reject({ message: errors.INVALID_PASSWORD });
    }

    return Promise.resolve({ message: success.LOGIN_SUCCESS });
  },

  async sendOTP(data: string) {
    if (data !== "666666") {
      toast.error(errors.INVALID_OTP);
      return Promise.reject({ message: errors.INVALID_OTP });
    }
    toast.success(success.CONGRATULATIONS);
    return Promise.resolve({ message: success.CONGRATULATIONS });
  },
};
