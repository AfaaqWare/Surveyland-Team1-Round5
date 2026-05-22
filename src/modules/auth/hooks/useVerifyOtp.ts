"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { VerifyOtp, VerifyOtpResponse } from "../api/verify-otp";
import { TokenService } from "@/services/tokenService";

export function useVerifyOtp() {
  return useApiMutation({
    mutationFn: VerifyOtp,
    options: {
      onSuccess: (data: VerifyOtpResponse) => {
        // Check if verification was successful and has token data
        if (data.success && data.data?.accessToken) {
          TokenService.setToken(data.data.accessToken);
          
          // Optionally store refresh token if needed
          if (data.data.refreshToken) {
            localStorage.setItem("refreshToken", data.data.refreshToken);
          }
          
          // Optionally store user data
          if (data.data.user) {
            localStorage.setItem("user", JSON.stringify(data.data.user));
          }
        }
      },
    },
  });
}