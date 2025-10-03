import {
  QueryKey,
  useQuery,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";

import { ApiClientError } from "@/config";

export function useAppQuery<
  TQueryFnData = unknown,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(
  options: UseQueryOptions<TQueryFnData, ApiClientError, TData, TQueryKey>
): UseQueryResult<TData, ApiClientError> {
  return useQuery<TQueryFnData, ApiClientError, TData, TQueryKey>(options);
}
