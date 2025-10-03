import { useState } from "react";

import { initialData } from "./authConstants";
import { AuthContext } from "./authContext";
import type { AuthProviderProps } from "./authTypes";

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuth, setIsAuth] = useState(initialData.hasPassedLoginStep);
  const toggleAuth = () => {
    setIsAuth((prev) => !prev);
  };

  return (
    <AuthContext.Provider value={{ hasPassedLoginStep: isAuth, toggleAuth }}>
      {children}
    </AuthContext.Provider>
  );
};
