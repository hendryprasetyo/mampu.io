import { type QueryConfig } from "@/lib/queryClient";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { cleanParams } from "@/lib/utils";
import { IBaseQueryParams } from "@/types/request";
import { getTodos } from "..";

export const getTodosQueryKey = (params?: IBaseQueryParams) => [
  params?.userId,
  "todos",
];

export const getTodosQueryOptions = (params: UseGetTodosParams) => {
  return queryOptions({
    queryKey: getTodosQueryKey(params),
    queryFn: () =>
      getTodos(
        cleanParams(
          {
            userId: params.userId,
          },
          { removeZero: true },
        ),
      ),
  });
};

interface UseGetTodosParams extends IBaseQueryParams {
  queryConfig?: QueryConfig<typeof getTodosQueryOptions>;
}

export const useTodos = (params: UseGetTodosParams) => {
  return useQuery({
    ...getTodosQueryOptions(params),
    ...params.queryConfig,
  });
};
