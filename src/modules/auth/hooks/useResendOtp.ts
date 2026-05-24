"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { ResendOtp, ResendOtpResponse } from "../api/resend-otp";

export function useResendOtp() {
  return useApiMutation({
    mutationFn: ResendOtp,
    options: {
      onSuccess: (data: ResendOtpResponse) => {
        // Optional: Handle success logging or additional logic
        console.log("OTP resent successfully:", data.message);
      },
      onError: (error) => {
        console.error("Failed to resend OTP:", error);
      },
    },
  });
}