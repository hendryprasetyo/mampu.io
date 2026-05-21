export interface IBaseQueryParams {
  userId?: number;
  [key: string]: unknown;
}

export type TGetDetailParams = {
  id: number;
};
