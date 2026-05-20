import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

export class AxiosService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_HOST,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error("[API ERROR]", error);

        return Promise.reject(
          new Error(
            error.response?.data?.message ||
              error.message ||
              "Something went wrong",
          ),
        );
      },
    );
  }

  async request<T = unknown>(
    config: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.client.request<T>(config);
  }

  getInstance(): AxiosInstance {
    return this.client;
  }
}

export const axiosService = new AxiosService();
