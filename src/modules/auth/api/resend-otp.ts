import ApiClient from "@/services/ApiClient";

export interface ResendOtpPayload {
  email: string;
}

export interface ResendOtpResponse {
  success: boolean;
  message: string;
  data?: {
    otp?: string; // Optional: for development/debugging only
  };
}

export function ResendOtp(payload: ResendOtpPayload): Promise<ResendOtpResponse> {
  return ApiClient.post<ResendOtpResponse>(`/auth/resend-otp`, payload);
}