import { apiPost } from "@/shared/api";
import type { AuthResponseDto } from "@/entities/user/model/types";

export interface LoginCredentials {
  username: string;
  password: string;
  expiresInMins?: number;
}

export async function loginApi(credentials: LoginCredentials): Promise<AuthResponseDto> {
  return apiPost<AuthResponseDto, LoginCredentials>("/auth/login", {
    ...credentials,
    expiresInMins: 60,
  });
}
