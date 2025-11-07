import { z } from "zod";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z
    .string()
    .url()
    .default("http://localhost:3000/api"),
  NEXT_PUBLIC_API_TIMEOUT: z
    .string()
    .default("20000")
    .transform((v) => Number(v))
    .pipe(z.number().positive().int()),
  NEXT_PUBLIC_ENABLE_API_LOGGING: z
    .enum(["true", "false"]) // logging client side
    .default("false")
    .transform((v) => v === "true"),
});

export const env = clientEnvSchema.parse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_API_TIMEOUT: process.env.NEXT_PUBLIC_API_TIMEOUT,
  NEXT_PUBLIC_ENABLE_API_LOGGING: process.env.NEXT_PUBLIC_ENABLE_API_LOGGING,
});


