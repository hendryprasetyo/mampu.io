import { type QueryConfig } from "@/lib/queryClient";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { getPosts } from "..";
import { IBaseQueryParams } from "@/types/request";
import { cleanParams } from "@/lib/utils";

export const getPostsQueryKey = (params?: IBaseQueryParams) => [
  params?.userId,
  "posts",
];

export const getPostsQueryOptions = (params: UseGetPostsParams) => {
  return queryOptions({
    queryKey: getPostsQueryKey(params),
    queryFn: () =>
      getPosts(
        cleanParams(
          {
            userId: params.userId,
          },
          { removeZero: true },
        ),
      ),
  });
};

interface UseGetPostsParams extends IBaseQueryParams {
  queryConfig?: QueryConfig<typeof getPostsQueryOptions>;
}

export const usePosts = (params: UseGetPostsParams) => {
  return useQuery({
    ...getPostsQueryOptions(params),
    ...params.queryConfig,
  });
};
