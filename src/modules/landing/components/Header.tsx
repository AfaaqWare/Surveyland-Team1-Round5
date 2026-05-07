"use client";

import { useTranslations } from "next-intl";
import Heading from "@/shared/components/molecules/Heading";
export default function FAQHeader() {
  const t = useTranslations("faqsPage.header");

  return (
    <div className="my-15">
      <Heading title={t("titlePrefix")} subtitle={t("subtitle")} />
    </div>
  );
}
