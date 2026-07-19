"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

function maskEmail(email: string): string {
  if (!email) return "";
  const [local, domain] = email.split("@");
  if (!domain) return email;

  const maskedLocal =
    local.length <= 2
      ? local[0] + "*"
      : local[0] + "*".repeat(local.length - 1);

  const domainParts = domain.split(".");
  const tld = domainParts.pop() ?? "";
  const domainName = domainParts.join(".");
  const maskedDomain =
    domainName.length <= 2
      ? domainName[0] + "*"
      : domainName[0] + "*".repeat(domainName.length - 1);

  return `${maskedLocal}@${maskedDomain}.${tld}`;
}

export default function OTPForgetForm() {
  const t = useTranslations();
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timeLeft <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const digits = pastedData.split("");
      const newOtp = [...otp];
      digits.forEach((digit, idx) => {
        if (idx < 6) newOtp[idx] = digit;
      });
      setOtp(newOtp);
      const lastIndex = Math.min(digits.length - 1, 5);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  const resetOtp = () => {
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = () => {
    const enteredOtp = otp.join("");
    
    if (enteredOtp.length !== 6) {
      errorAlert(t("auth.otp.invalid-length"));
      return;
    }

    const expectedOtp = sessionStorage.getItem("actual_otp");
    
    if (expectedOtp && enteredOtp === expectedOtp) {
      successAlert(t("auth.otp.success"));
      sessionStorage.setItem("reset_otp", enteredOtp);
      sessionStorage.removeItem("actual_otp");
      router.push(`/new-password?email=${encodeURIComponent(email)}&otp=${enteredOtp}`);
    } else {
      errorAlert(t("auth.otp.error"));
      resetOtp();
    }
  };

  const handleResend = () => {
    // Optional: You can implement this by calling forgot-password API again
    // Or simply inform the user to go back
    errorAlert("Please go back and request a new OTP");
  };

  const isComplete = otp.join("").length === 6;

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 py-4">
      <div className="w-full max-w-md flex flex-col items-center gap-8">
      

        <div className="text-center flex flex-col gap-2">
          <Title size="xxl" variant="primary" center className="font-bold">
            {t("auth.otp.verify-title")}
          </Title>
          <Text size="md" variant="secondary" center className="font-regular">
            {t("auth.otp.code-sent", { email: maskEmail(email) })}
          </Text>
        </div>

        <div className="w-full flex justify-center gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              autoFocus={index === 0}
              aria-label={`OTP digit ${index + 1}`}
              className={[
                "w-12 h-14 md:w-14 md:h-16",
                "text-center text-2xl font-bold",
                "ds-bg-form rounded-xl",
                "border-2 transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-primary/20",
                digit ? "border-primary" : "border-gray-200 focus:border-primary",
              ].join(" ")}
            />
          ))}
        </div>

        <div className="text-center">
          {!canResend ? (
            <div className="flex items-center gap-2 justify-center">
              <Text size="sm" variant="secondary" className="p-0">
                {t("auth.otp.resend-timer", { time: formatTime(timeLeft) })}
              </Text>
            </div>
          ) : (
            <Button
              onClick={handleResend}
              variant="ghost"
              size="sm"
              className="underline underline-offset-4"
            >
              {t("auth.otp.send-again")}
            </Button>
          )}
        </div>

        <Button
          onClick={handleSubmit}
          variant="primary"
          size="md"
          isRounded
          disabled={!isComplete}
          className="w-full h-12 ds-text-white cursor-pointer"
        >
          {t("auth.otp.verify-button")}
        </Button>
      </div>
    </div>
  );
}