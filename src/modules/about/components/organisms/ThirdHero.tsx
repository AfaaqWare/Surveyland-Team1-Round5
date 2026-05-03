import { aboutThirdHero } from "@/assets/images/images";
import HeroSections from "@/shared/components/organisms/HeroSections";
import { useTranslations } from "next-intl";
import React from "react";

export default function ThirdHero() {
  const t = useTranslations();
  return (
    <HeroSections
      title={t("aboutPage.heroSection3.title")}
      text={t("aboutPage.heroSection3.description")}
      btn1={t("aboutPage.heroSection3.ctaBtn")}
      img={aboutThirdHero}
    ></HeroSections>
  );
}
