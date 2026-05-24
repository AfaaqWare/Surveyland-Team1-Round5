"use client";

import { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";
import { useForgotPasswordOtp } from "../../hooks/useForgotPasswordOtp";

// ── Constants ──────────────────────────────────────────────────────────────

const OTP_LENGTH = 6;

// ── Props ──────────────────────────────────────────────────────────────────

interface ForgotPasswordOtpFormProps {
  /** The email that received the OTP — passed from the previous step */
  email: string;
}

// ── Component ──────────────────────────────────────────────────────────────

const ForgotPasswordOtpForm = ({ email }: ForgotPasswordOtpFormProps) => {
  const [otpValues, setOtpValues] = useState<string[]>(
    Array(OTP_LENGTH).fill("")
  );
  const [newPassword, setNewPassword] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const { sendOtp, verifyOtpAndReset, isSending, isResetting, resetError } =
    useForgotPasswordOtp();

  // ── OTP Input Helpers ─────────────────────────────────────────────────

  const focusNext = (index: number) => {
    if (index < OTP_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  };

  const focusPrev = (index: number) => {
    if (index > 0) inputRefs.current[index - 1]?.focus();
  };

  const getOtpString = () => otpValues.join("");

  // ── OTP Handlers ──────────────────────────────────────────────────────

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const digit = value.slice(-1);
    const updated = [...otpValues];
    updated[index] = digit;
    setOtpValues(updated);
    if (digit) focusNext(index);
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (otpValues[index]) {
        const updated = [...otpValues];
        updated[index] = "";
        setOtpValues(updated);
      } else {
        focusPrev(index);
      }
    } else if (e.key === "ArrowLeft") {
      focusPrev(index);
    } else if (e.key === "ArrowRight") {
      focusNext(index);
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    const updated = [...otpValues];
    for (let i = 0; i < OTP_LENGTH; i++) {
      updated[i] = pasted[i] ?? "";
    }
    setOtpValues(updated);
    const lastIndex = Math.min(pasted.length - 1, OTP_LENGTH - 1);
    inputRefs.current[lastIndex]?.focus();
  };

  // ── Submit ────────────────────────────────────────────────────────────

  const handleSubmit = () => {
    const otp = getOtpString();
    if (otp.length < OTP_LENGTH || !newPassword) return;
    verifyOtpAndReset({ email, otp, newPassword });
  };

  const handleResend = () => {
    sendOtp({ email });
    setOtpValues(Array(OTP_LENGTH).fill(""));
    inputRefs.current[0]?.focus();
  };

  // ── Render ────────────────────────────────────────────────────────────

  const isComplete = getOtpString().length === OTP_LENGTH && newPassword.length > 0;

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Subtitle */}
      <p className="text-sm text-gray-500 text-center">
        We sent a {OTP_LENGTH}-digit code to{" "}
        <span className="font-medium text-gray-800">{email}</span>
      </p>

      {/* OTP Inputs */}
      <div className="flex gap-3">
        {otpValues.map((val, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={val}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={`
              w-12 h-12 text-center text-lg font-semibold rounded-xl border-2
              outline-none transition-all duration-200
              ${val ? "border-primary bg-primary/5" : "border-gray-200"}
              focus:border-primary focus:ring-2 focus:ring-primary/20
            `}
          />
        ))}
      </div>

      {/* New Password Input */}
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          New Password
        </label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Enter new password"
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200
            outline-none transition-all duration-200
            focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Error */}
      {resetError && (
        <p className="text-sm text-red-500 text-center">
          {(resetError as any)?.response?.data?.message ??
            "Something went wrong. Please try again."}
        </p>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={!isComplete || isResetting}
        className="w-full py-3 rounded-xl bg-primary text-white font-semibold
          transition-all duration-200 hover:bg-primary/90
          disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isResetting ? "Resetting…" : "Reset Password"}
      </button>

      {/* Resend */}
      <div className="flex items-center gap-1 text-sm text-gray-500">
        <span>Didn't receive the code?</span>
        <button
          onClick={handleResend}
          disabled={isSending}
          className="font-semibold text-primary hover:underline disabled:opacity-50"
        >
          {isSending ? "Sending…" : "Resend"}
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordOtpForm;