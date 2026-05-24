import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import {
  forgotPassword,
  resetPassword,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "../api/forgot-password-otp";

// ── Hook ───────────────────────────────────────────────────────────────────

export const useForgotPasswordOtp = () => {
  const router = useRouter();

  // ── Step 1: Send OTP ─────────────────────────────────────────────────

  const {
    mutate: sendOtp,
    isPending: isSending,
    error: sendError,
    isSuccess: isSent,
  } = useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => forgotPassword(payload),
    onError: (error) => {
      console.error("Forgot password failed:", error);
    },
  });

  // ── Step 2: Verify OTP + Reset Password ───────────────────────────────

  const {
    mutate: verifyOtpAndReset,
    isPending: isResetting,
    error: resetError,
    isSuccess: isReset,
  } = useMutation({
    mutationFn: (payload: ResetPasswordPayload) => resetPassword(payload),
    onSuccess: () => {
      router.push("/auth/login");
    },
    onError: (error) => {
      console.error("Reset password failed:", error);
    },
  });

  // ── Return ────────────────────────────────────────────────────────────

  return {
    // Actions
    sendOtp,
    verifyOtpAndReset,

    // States
    isSending,
    isResetting,
    isSent,
    isReset,

    // Errors
    sendError,
    resetError,
  };
};