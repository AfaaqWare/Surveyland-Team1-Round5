import ApiClient from "@/services/ApiClient";

export interface VerifyOtpPayload {
  email: string;
  code: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  data?: {
    accessToken?: string;
    refreshToken?: string;
    user?: {
      email: string;
      name: string;
      id: number;
      role: string;
    };
  };
}

export function VerifyOtp(payload: VerifyOtpPayload): Promise<VerifyOtpResponse> {
  return ApiClient.post<VerifyOtpResponse>(`/auth/verify-otp`, payload);
}