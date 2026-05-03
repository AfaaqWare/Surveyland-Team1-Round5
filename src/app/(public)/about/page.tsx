"use client";
import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { SmallBox } from "@/shared/components/molecules/SmallBox";
import imgHero from "../../../assets/images/aboutimage.svg";
import { AboutData } from "@/modules/landing/utils/data";
import { useTranslations } from "next-intl";
import ThirdHero from "@/modules/about/components/organisms/ThirdHero";
import SectionHow from "@/shared/components/organisms/SectionHow";
import AboutCards from "@/modules/landing/components/AboutCards";
import BoxesAboutSection from "@/modules/landing/components/BoxesAboutSection";
import HeroSections from "@/shared/components/organisms/HeroSections";
export default function page() {
  const t = useTranslations();

  return (
    <PublicTemplate>
      <HeroSections
        title={t(AboutData[0].title)}
        text={t(AboutData[0].text)}
        btn1={t(AboutData[0].btn1 ?? "")}
        btn2={t(AboutData[0].btn2 ?? "")}
        img={imgHero}
      ></HeroSections>
      <TradingAction />
      <SectionHow />
      <ThirdHero />
      <AboutCards />  {/* Mohamed Nawsany */}
      <BoxesAboutSection />
    </PublicTemplate>
  );
}
