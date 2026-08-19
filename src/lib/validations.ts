import { z } from "zod";

/** Shared Zod helpers — foundation for future nomination / auth schemas */
export const emailSchema = z.string().email("Please enter a valid email address");
export const requiredString = (label: string) => z.string().min(1, `${label} is required`);
export const phoneSchema = z.string().min(7, "Phone number looks too short").optional();

export function parseOrThrow<T>(schema: z.ZodSchema<T>, data: unknown): T {
  return schema.parse(data);
}

export function getZodErrors(error: z.ZodError) {
  return error.flatten().fieldErrors;
}
