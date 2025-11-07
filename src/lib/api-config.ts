import { env } from "@/lib/env";

export const API = {
  BASE_URL: env.NEXT_PUBLIC_API_BASE_URL,
  PREFIX: {
    AUTH: "/auth",
    USERS: "/users",
    PRODUCTS: "/products",
    ORDERS: "/orders",
    FILES: "/files",
  },
};

export function joinPath(...parts: string[]): string {
  return parts
    .filter(Boolean)
    .map((p, i) => (i === 0 ? p.replace(/\/$/, "") : p.replace(/^\//, "")))
    .join("/");
}

export function apiUrl(...segments: string[]): string {
  return joinPath(API.BASE_URL, ...segments);
}


