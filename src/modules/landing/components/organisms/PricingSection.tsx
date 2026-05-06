"use client";
import React, { useState } from "react";
import PricingBtn from "../atoms/PricingBtn";
import { useTranslations } from "next-intl";
import PricingCard from "@/modules/landing/components/molecules/PricingCard";

export default function PricingSection() {
  const t = useTranslations();
  const [isMonthly, setIsMonthly] = useState(true);
  const data = {
    title: "pricingPage.card1.title",
    description: "pricingPage.card1.description",
    price: 25,
    plan: "pricingPage.card1.plan",
    feature1: "pricingPage.card1.feature1",
    feature2: "pricingPage.card1.feature2",
    feature3: "pricingPage.card1.feature3",
    feature4: "pricingPage.card1.feature4",
  };

  return (
    <div>
      <div className="mx-auto text-center mt-11 mb-32 ds-bg rounded-full w-fit">
        <PricingBtn
          isActive={isMonthly}
          type="month"
          setIsMonthly={setIsMonthly}
        >
          {t("pricingPage.btn1")}
        </PricingBtn>
        <PricingBtn
          isActive={!isMonthly}
          type="year"
          setIsMonthly={setIsMonthly}
        >
          {t("pricingPage.btn2")}
        </PricingBtn>
      </div>
      <div className="flex gap-8 justify-center">
        <PricingCard data={data} isMonthly={isMonthly} isActive={false} />
      </div>
    </div>
  );
}
