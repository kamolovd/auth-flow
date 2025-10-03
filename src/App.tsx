import "./App.css";

import { useContext } from "react";

import { LoginForm, OTPForm } from "@/components";

import { AuthContext } from "./providers";

const App = () => {
  const { hasPassedLoginStep } = useContext(AuthContext);

  return (
    <div className="flex justify-center items-center h-screen">
      {!hasPassedLoginStep ? <LoginForm /> : <OTPForm />}
    </div>
  );
};

export default App;
