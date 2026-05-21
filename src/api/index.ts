import { axiosService } from "@/lib/AxiosService";
import { BaseHeaderOptions, CallApiParams } from "@/types/api";
import { IBaseQueryParams } from "@/types/request";
import { IPostResponse, ITodoResponse, IUser } from "@/types/response";

export const urls = {
  users: "/users",
  posts: "/posts",
  todos: "/todos",
};

function buildBaseHeaders(options?: BaseHeaderOptions) {
  return {
    "Content-Type": options?.isForm
      ? "multipart/form-data"
      : "application/json",
  };
}

export async function callApi<TResponse = unknown, TBody = unknown>(
  param: CallApiParams<TBody>,
): Promise<TResponse> {
  const {
    endpoint,
    method,
    params = {},
    data = {},
    headers = {},
    responseType = "json",
    signal,
    timeout,
  } = param;

  const options = {
    url: endpoint,
    method,
    headers: { ...buildBaseHeaders(), ...headers },
    signal,
    data,
    params,
    responseType,
    timeout: timeout ?? Number(process.env.NEXT_PUBLIC_API_TIMEOUT),
    withCredentials: true,
  };

  const response = await axiosService.request<TResponse>(options);
  if (responseType === "blob") {
    return response.data as unknown as TResponse;
  }
  return response.data as TResponse;
}

export const getUsers = (): Promise<IUser[]> =>
  callApi<IUser[]>({
    endpoint: urls.users,
    method: "get",
  });

export const getUserDetail = (id: number): Promise<IUser> =>
  callApi<IUser>({
    endpoint: `${urls.users}/${id}`,
    method: "get",
  });

export const getPosts = (params?: IBaseQueryParams): Promise<IPostResponse[]> =>
  callApi<IPostResponse[]>({
    endpoint: urls.posts,
    method: "get",
    params,
  });

export const getTodos = (params?: IBaseQueryParams): Promise<ITodoResponse[]> =>
  callApi<ITodoResponse[]>({
    endpoint: urls.todos,
    method: "get",
    params,
  });
