import ApiClient from "@/services/ApiClient";

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  accessToken: string;
  refreshToken: string;
  user: {
    email: string;
    name: string;
    id: number;
    role: string;
  };
}

export function Login(payload: LoginPayload): Promise<LoginResponse> {
  return ApiClient.post<LoginResponse>(`/auth/login`, payload);
}
