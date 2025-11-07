import { AxiosError } from "axios";
import { z } from "zod";

export type NormalizedError = {
  message: string;
  status?: number;
  code?: string | number;
  details?: unknown;
  fieldErrors?: Record<string, string[]>;
};

export function fromUnknown(error: unknown): NormalizedError {
  if (error instanceof AxiosError) {
    const data = error.response?.data as any;
    return {
      message: data?.message || error.message || "Request error",
      status: error.response?.status,
      code: (data?.code as any) ?? error.code,
      details: data,
    };
  }
  if (error instanceof z.ZodError) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of error.issues) {
      const path = issue.path.join(".") || "_"
      fieldErrors[path] = fieldErrors[path] || [];
      fieldErrors[path].push(issue.message);
    }
    return { message: "Validation error", fieldErrors };
  }
  if (error instanceof Error) {
    return { message: error.message };
  }
  return { message: "Unknown error" };
}


