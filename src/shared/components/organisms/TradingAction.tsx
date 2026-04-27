"use client";

import SmallBox from "../molecules/SmallBox";
import { useTranslations } from "next-intl";
import { TradingActionData } from "@/shared/utils/data";
import Title from "../atoms/Title";

export default function TradingAction() {
  const t = useTranslations();

  return (
    <section className="py-12 md:py-20">
      <Title
        size="lg"
        variant="dark"
        center={true}
        className="p-0 mb-10"
      >
        {t("TradingAction.title")}
      </Title>
      <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
        {TradingActionData.map((item) => (
          <SmallBox
            key={item.id}
            value={t(item.valueKey)}
            label={t(item.labelKey)}
          />
        ))}
      </div>
    </section>
  );
}