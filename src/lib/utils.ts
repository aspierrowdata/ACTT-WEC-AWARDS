import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatReference(id: string) {
  // JetBrains Mono formatted reference e.g. ACTT-2026-XXXX
  return id.toUpperCase();
}
