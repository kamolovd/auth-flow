import { QueryClient } from "@tanstack/react-query";

export type ApiClientError = {
  message: string;
};

export const queryClient = new QueryClient();
