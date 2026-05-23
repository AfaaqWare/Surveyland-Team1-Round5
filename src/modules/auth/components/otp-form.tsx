"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { useVerifyOtp } from "../hooks/useVerifyOtp";
import { useResendOtp } from "../hooks/useResendOtp";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

interface OTPFormProps {
  email: string;
  onBack?: () => void;
}

export default function OTPForm({ email }: OTPFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyOtp();
  const { mutate: resendOtp, isPending: isResending } = useResendOtp();

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Handle OTP input change
  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle key press
  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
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

  // Handle submit
  const handleSubmit = () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      errorAlert(t("auth.otp.invalid-length"));
      return;
    }

    verifyOtp(
      { email, code: otpCode },
      {
        onSuccess: (response) => {
          // Check if verification was successful based on API response
          if (response.success) {
            successAlert(response.message || t("auth.otp.success"));
            router.push("/");
          } else {
            errorAlert(response.message || t("auth.otp.error"));
            setOtp(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();
          }
        },
        onError: (error) => {
          errorAlert(t("auth.otp.error"));
          setOtp(["", "", "", "", "", ""]);
          inputRefs.current[0]?.focus();
        },
      },
    );
  };

  // Handle resend OTP
  const handleResend = () => {
    resendOtp(
      { email },
      {
        onSuccess: (response) => {
          if (response.success) {
            successAlert(response.message || t("auth.otp.resend-success"));
            setTimeLeft(120);
            setCanResend(false);
            setOtp(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();

            // Optional: Log the OTP for development (remove in production)
            if (process.env.NODE_ENV === "development" && response.data?.otp) {
              console.log("Development OTP:", response.data.otp);
            }
          } else {
            errorAlert(response.message || t("auth.otp.resend-error"));
          }
        },
        onError: () => {
          errorAlert(t("auth.otp.resend-error"));
        },
      },
    );
  };

  return (
    <div className="w-full h-screen flex flex-col md:flex-row gap-3">
      <div className="w-full md:w-full h-full flex flex-col justify-center items-center">
        <div className="w-full md:w-1/2 px-4 md:px-0 flex flex-col justify-center items-center gap-6">
          <Title
            size="xxl"
            variant="primary"
            center={true}
            className="p-0 normal-case font-bold mt-4 md:mt-0"
          >
            {t("auth.otp.verify-title")}
          </Title>

          <div className="w-full flex flex-col justify-center items-center gap-10">
            <div className="w-full flex flex-col justify-center items-center gap-4">
              <Text
                size="md"
                variant="secondary"
                center={true}
                className="p-0 normal-case font-regular"
              >
                {t("auth.otp.code-sent", { email })}
              </Text>

              {/* OTP Input Fields */}
              <div className="w-full flex justify-center gap-3 my-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className="w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-bold 
                             ds-bg-form border-2 border-gray-200 rounded-xl 
                             focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                             transition-all duration-200"
                    disabled={isVerifying}
                    autoFocus={index === 0}
                  />
                ))}
              </div>

              {/* Timer and Resend Button */}
              <div className="text-center">
                {timeLeft > 0 ? (
                  <Text size="sm" variant="secondary" className="p-0">
                    {t("auth.otp.resend-timer", { time: formatTime(timeLeft) })}
                  </Text>
                ) : (
                  <Button
                    onClick={handleResend}
                    variant="primary"
                    size="md"
                    isRounded={true}
                    className="w-full md:w-100 h-10 ds-text-white cursor-pointer"
                    disabled={isResending}
                  >
                    {isResending
                      ? t("auth.otp.sending")
                      : t("auth.otp.send-again")}
                  </Button>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="w-full">
              <Button
                onClick={handleSubmit}
                variant="primary"
                size="md"
                isRounded={true}
                className="w-full md:w-100 h-10 ds-text-white cursor-pointer"
                disabled={isVerifying || otp.join("").length !== 6}
              >
                {isVerifying
                  ? t("auth.otp.verifying")
                  : t("auth.otp.verify-button")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
