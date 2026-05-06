import React from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";
import { Check } from "@/assets/icons/icons";

interface PricingData {
  title: string;
  description: string;
  price: number;
  plan: string;
  feature1: string;
  feature2: string;
  feature3: string;
  feature4: string;
}

interface PricingCardProps {
  isActive: boolean;
  isMonthly: boolean;
  data: PricingData;
}
export default function PricingCard({
  isActive,
  isMonthly,
  data,
}: PricingCardProps) {
  const t = useTranslations();
  return (
    <div
      className={`font-inter rounded-2xl p-10 flex flex-col gap-6 ${isActive ? "ds-bg-primary text-white -mt-12" : "ds-text-primary ds-bg"}`}
    >
      <h3 className="font-poppins font-medium text-3xl leading-none tracking-normal ">
        {t(data.title)}
      </h3>
      <p className="font-normal text-base leading-7 tracking-normal">
        {t(data.description)}
      </p>
      <p>
        <span className="font-bold text-5xl leading-tight tracking-normal">
          ${isMonthly ? data.price : data.price * 0.9}
        </span>{" "}
        <span className="font-medium text-lg leading-tight tracking-normal">
          {t(data.plan)}
        </span>
      </p>
      <p className="font-medium text-lg leading-tight tracking-normal">
        {t("pricingPage.cardtitle")}
      </p>
      <ul className="flex flex-col gap-4">
        <li
          key={1}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal"
        >
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}
          >
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature1)}
        </li>
        <li
          key={2}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal"
        >
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}
          >
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature2)}
        </li>
        <li
          key={3}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal"
        >
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}
          >
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature3)}
        </li>
        <li
          key={4}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal"
        >
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}
          >
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature4)}
        </li>
      </ul>
      <Button
        isRounded={true}
        className={` ${!isActive ? "ds-bg-primary ds-text-white" : "ds-text-secondary ds-bg"}`}
      >
        {t("pricingPage.cardBtn")}
      </Button>
    </div>
  );
}
