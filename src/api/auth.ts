import apiClient from "./client";
import { LoginPayload, TokenResponse } from "../types/auth";

export async function login(payload: LoginPayload): Promise<TokenResponse> {
  const { data } = await apiClient.post<TokenResponse>("/api/login", payload);
  return data;
}

export async function logout(): Promise<void> {
  await apiClient.delete("/api/logout");
}
