
// ── Types ──────────────────────────────────────────────────────────────────

import axiosInstance from "@/services/AxiosConfig";

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
}


export const forgotPassword = async (
  payload: ForgotPasswordPayload
): Promise<{ message: string }> => {
  const { data } = await axiosInstance.post<{ message: string }>(
    "/auth/forgot-password",
    payload
  );
  return data;
};


export const resetPassword = async (
  payload: ResetPasswordPayload
): Promise<{ message: string }> => {
  const { data } = await axiosInstance.post<{ message: string }>(
    "/auth/reset-password",
    payload
  );
  return data;
};