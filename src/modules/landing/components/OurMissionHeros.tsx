"use client";
import ReverseHeros from "@/shared/components/organisms/ReverseHero";
import { aboutHeroSection2 } from "@/assets/images/images";
import { useTranslations } from "next-intl";
export default function OurMissionHeros() {
  const t = useTranslations();
  return (
    <div className="ds-container">
      <ReverseHeros
        title={t("aboutPage.heroSection2.title")}
        text={t("aboutPage.heroSection2.text")}
        btn1={t("aboutPage.heroSection2.btn")}
        img={aboutHeroSection2}
      ></ReverseHeros>
    </div>
  );
}
