export type CallApiParams<T = unknown> = {
  endpoint: string;
  method: "get" | "post" | "put" | "delete" | "patch";
  params?: Record<string, unknown>;
  data?: T;
  headers?: Record<string, string>;
  responseType?: "json" | "blob";
  signal?: AbortSignal;
  timeout?: number;
};

export type BaseHeaderOptions = {
  deviceId?: string | null;
  tz?: string;
  isForm: boolean;
};
