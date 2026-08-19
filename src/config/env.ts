import { z } from "zod";

/**
 * Centralised, validated environment access.
 * Server secrets are never exposed to the client.
 * Use `serverEnv` on server only, `clientEnv` is safe for client.
 */

const serverSchema = z.object({
  DATABASE_URL: z.string().url().or(z.string().startsWith("postgresql://")).optional(),
  AUTH_SECRET: z.string().min(1).optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  // Storage (S3 / R2 / etc.)
  STORAGE_ENDPOINT: z.string().optional(),
  STORAGE_REGION: z.string().optional(),
  STORAGE_BUCKET: z.string().optional(),
  STORAGE_ACCESS_KEY_ID: z.string().optional(),
  STORAGE_SECRET_ACCESS_KEY: z.string().optional(),
  // Email (SMTP / Resend / SES)
  EMAIL_FROM: z.string().email().optional(),
  EMAIL_HOST: z.string().optional(),
  EMAIL_PORT: z.string().optional(),
  EMAIL_USER: z.string().optional(),
  EMAIL_PASS: z.string().optional(),
  // CAPTCHA
  CAPTCHA_SITE_KEY: z.string().optional(),
  CAPTCHA_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_CAPTCHA_SITE_KEY: z.string().optional(),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().optional(),
  NEXT_PUBLIC_CAPTCHA_SITE_KEY: z.string().optional(),
});

function getServerEnv() {
  const parsed = serverSchema.safeParse(process.env);
  if (!parsed.success) {
    console.warn("[env] Server env validation warnings:", parsed.error.flatten());
    return process.env as z.infer<typeof serverSchema>;
  }
  return parsed.data;
}

function getClientEnv() {
  if (typeof window === "undefined") return {} as z.infer<typeof clientSchema>;
  const parsed = clientSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_CAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY,
  });
  return parsed.success ? parsed.data : ({} as z.infer<typeof clientSchema>);
}

export const serverEnv = getServerEnv();
export const clientEnv = getClientEnv();

export function assertRequiredEnv(keys: string[]) {
  const missing = keys.filter((k) => !process.env[k]);
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}
