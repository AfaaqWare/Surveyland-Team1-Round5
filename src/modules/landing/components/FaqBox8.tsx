import Faqsbox from "@/shared/components/molecules/Faqsbox";
import { useTranslations } from "next-intl";
import React from "react";

export default function FaqBox8() {
  const t = useTranslations();
  return (
    <div className="mb-10 mt-10">
      <div>
        <Faqsbox
          title={t("faqsPage.box8.title")}
          text={t("faqsPage.box8.text")}
        />
      </div>
    </div>
  );
}
