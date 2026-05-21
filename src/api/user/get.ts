import { type QueryConfig } from "@/lib/queryClient";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { getUserDetail, getUsers } from "..";
import { TGetDetailParams } from "@/types/request";

export const getUsersQueryKey = () => ["users"];
export const getDetailUserQueryKey = (params?: TGetDetailParams) => [
  params?.id,
  "user_detail",
];

export const getUsersQueryOptions = () => {
  return queryOptions({
    queryKey: getUsersQueryKey(),
    queryFn: () => getUsers(),
  });
};

export const getDetailUserQueryOptions = (params: UseGetDetailUserParams) => {
  return queryOptions({
    queryKey: getDetailUserQueryKey(params),
    queryFn: () => getUserDetail(params.id),
  });
};

interface UseGetUsersParams {
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>;
}

interface UseGetDetailUserParams extends TGetDetailParams {
  queryConfig?: QueryConfig<typeof getDetailUserQueryOptions>;
}

export const useUsers = (params: UseGetUsersParams) => {
  return useQuery({
    ...getUsersQueryOptions(),
    ...params.queryConfig,
  });
};

export const useDetailUser = (params: UseGetDetailUserParams) => {
  return useQuery({
    ...getDetailUserQueryOptions(params),
    ...params.queryConfig,
  });
};
