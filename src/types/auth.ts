export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface TokenResponse {
  token: string;
  user: AuthUser;
}
