"use client";

import axios, { AxiosError } from "axios";
import { env } from "@/lib/env";
import { toast } from "sonner";
import { API } from "@/lib/api-config";

export const http = axios.create({
  baseURL: API.BASE_URL,
  withCredentials: true,
  timeout: env.NEXT_PUBLIC_API_TIMEOUT,
});

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any>) => {
    const message = (error.response?.data as any)?.message || error.message || "Request error";
    toast.error(message);
    return Promise.reject(error);
  }
);


