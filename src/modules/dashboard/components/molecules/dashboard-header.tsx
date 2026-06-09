import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import React from "react";
import { useTranslations } from "next-intl";

export default function DashboardHeader2({ title }: { title: string }) {
  const t = useTranslations();

  return (
    <div className="flex justify-between items-center w-full!">
      <Title size="md">{title}</Title>
      <div className="flex gap-2">
        <Button tag="link" href="/pricing" variant="orange">
          {t("dashboard.header.btn1")}
        </Button>
        <Button tag="link" href="create">
          {t("dashboard.header.btn2")}
        </Button>
      </div>
    </div>
  );
}
