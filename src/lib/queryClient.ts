/* eslint-disable @typescript-eslint/no-explicit-any */
import { QueryClient, type UseMutationOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Kapan perlu refresh data
      staleTime: 0,
      // Seberapa lama data di-cache
      gcTime: 5, // 5 minutes
      retry: (failureCount, error) => {
        if (
          error instanceof AxiosError &&
          error.status &&
          error.status >= 400 &&
          error.status < 500
        ) {
          return false;
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      onError: (err) => {},
    },
  },
});

export type ApiFnReturnType<FnType extends (...args: any) => Promise<any>> =
  Awaited<ReturnType<FnType>>;

export type QueryConfig<T extends (...args: any[]) => any> = Omit<
  ReturnType<T>,
  "queryKey" | "queryFn"
>;

export type InfiniteQueryConfig<T extends (...args: any[]) => any> = Omit<
  Awaited<ReturnType<T>>,
  "queryKey" | "queryFn" | "initialPageParam" | "getNextPageParam"
>;
export type MutationConfig<
  MutationFnType extends (...args: any) => Promise<any>,
> = UseMutationOptions<
  ApiFnReturnType<MutationFnType>,
  Error,
  Parameters<MutationFnType>[0]
>;

export type MutationConfigWithVariables<
  MutationFnType extends (...args: any) => Promise<any>,
  TVariables = Parameters<MutationFnType>[0],
> = UseMutationOptions<ApiFnReturnType<MutationFnType>, Error, TVariables>;
