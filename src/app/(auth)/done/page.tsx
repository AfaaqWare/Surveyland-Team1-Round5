"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { CheckCircle } from "lucide-react";
import Button from "@/shared/components/atoms/Button";

export default function DonePage() {
  const t = useTranslations("auth.done");
  const router = useRouter();

  return (
    <div className="min-h-screen ds-bg-alt flex items-center justify-center p-4">
      <div className="ds-bg rounded-3xl shadow-md p-12 flex flex-col items-center gap-6 max-w-lg w-full text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle size={40} className="text-green-500" />
        </div>

        <h1 className="text-2xl font-bold ds-text-primary uppercase tracking-wide">
          {t("title")}
        </h1>

        <p className="ds-text-secondary ds-text-sm">{t("message")}</p>

        <Button
          variant="primary"
          size="md"
          center
          onClick={() => router.replace("/sign-in")}
          className="w-48 h-12 mt-2">
          {t("button")}
        </Button>
      </div>
    </div>
  );
}
