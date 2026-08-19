/** Shared domain types — extended in later phases */

export type Role = "admin" | "viewer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface ApiResult<T> {
  data?: T;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}

export type NominationStatus = "pending" | "approved" | "rejected" | "archived";
