"use client";

import { useSearchParams } from "next/navigation";
import AuthTemplate from "./AuthTemplate";
import ForgotPasswordOtpForm from "./ForgotPasswordOtpForm";

// ── Page ───────────────────────────────────────────────────────────────────

/**
 * ForgotPasswordOtpPage
 *
 * Reads the `email` from URL search params set by the previous step:
 *   /auth/forgot-password-otp?email=user@example.com
 *
 * Flow:
 *   1. User enters email → POST /auth/forgot-password  (previous page)
 *   2. User enters OTP + new password → POST /auth/reset-password (this page)
 *   3. On success → redirect to /auth/login
 */
const ForgotPasswordOtpPage = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  return (
  <AuthTemplate>
    <ForgotPasswordOtpForm email={email} />
  </AuthTemplate>
);
};

export default ForgotPasswordOtpPage;