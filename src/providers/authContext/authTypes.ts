export interface IContextProvider {
  hasPassedLoginStep: boolean;
  toggleAuth: () => void;
}
export interface AuthProviderProps {
  children: React.ReactNode;
}
