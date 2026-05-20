import { type QueryConfig } from "@/lib/queryClient";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { getUsers } from "..";

export const getUsersQueryKey = () => ["users"];

export const getUsersQueryOptions = () => {
  return queryOptions({
    queryKey: getUsersQueryKey(),
    queryFn: () => getUsers(),
  });
};

interface UseGetUsersParams {
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>;
}

export const useUsers = (params: UseGetUsersParams) => {
  return useQuery({
    ...getUsersQueryOptions(),
    ...params.queryConfig,
  });
};
