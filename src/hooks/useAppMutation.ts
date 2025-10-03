import {
  useMutation,
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";

import { ApiClientError } from "@/config";

export function useAppMutation<
  TData = unknown,
  TVariables = void,
  TContext = unknown,
>(
  options: UseMutationOptions<TData, ApiClientError, TVariables, TContext>
): UseMutationResult<TData, ApiClientError, TVariables, TContext> {
  return useMutation<TData, ApiClientError, TVariables, TContext>(options);
}
