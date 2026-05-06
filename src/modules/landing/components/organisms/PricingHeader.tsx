import React from "react";
import { useTranslations } from "next-intl";
import Heading from "@/shared/components/molecules/Heading";

export default function PricingHeader() {
  const t = useTranslations();

  return (
    <Heading
      title={t("pricingPage.heading")}
      subtitle={t("pricingPage.text")}
    />
  );
}
