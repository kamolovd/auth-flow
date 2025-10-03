import { createContext } from "react";

import { initialData } from "./authConstants";
import type { IContextProvider } from "./authTypes";

export const AuthContext = createContext<IContextProvider>(initialData);
