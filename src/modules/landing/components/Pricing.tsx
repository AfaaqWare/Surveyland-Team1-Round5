import Heading from "@/shared/components/molecules/Heading";
import PricingCard from "@/shared/components/molecules/PricingCard";
import { useTranslations } from "next-intl";
import { pricingData } from "../utils/data";
import Button from "@/shared/components/atoms/Button";

export default function Pricing() {
  const t = useTranslations();
  return (
    <div className="flex flex-col justify-center items-center py-28 ds-container">
      <Heading
        title={t("homePage.fourthSection.pricing.title")}
        subtitle={t("homePage.fourthSection.pricing.subtitle")}
      />

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-20 gap-x-10  gap-5">
        {pricingData.map((price) => (
          <PricingCard
            key={price.id}
            title={price.title}
            price={price.text}
            responses={price.subtext}
            btnname={price.btn}
          />
        ))}
      </div>

      <Button size="md">{t("homePage.fourthSection.pricing.mainbtn")}</Button>
    </div>
  );
}
