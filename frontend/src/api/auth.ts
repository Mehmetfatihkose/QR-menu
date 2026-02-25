import { apiPost, apiGet } from "./client";
import type { User } from "@/types";

export async function login(email: string, password: string) {
  return apiPost<{ user: User; token: string }>("/auth/login", { email, password });
}

export async function logout() {
  return apiPost<{ ok: boolean }>("/auth/logout", {});
}

export async function me() {
  return apiGet<User>("/auth/me");
}
