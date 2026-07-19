"use client";
import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { hero1 } from "@/assets/images/images";
import HeroSections from "@/shared/components/organisms/HeroSections";
import { useTranslations } from "next-intl";
import AboutCards from "@/modules/landing/components/AboutCards";
import BoxesAboutSection from "@/modules/landing/components/BoxesAboutSection";
import OurMissionHeros from "@/modules/landing/components/OurMissionHeros";
import LeadershipCards from "@/modules/landing/components/LeadershipCards";
export default function Page() {
  const t = useTranslations();

  return (
    <PublicTemplate>
      <>
        <HeroSections
          namespace="aboutPage.heroSection1"
          img={hero1}
          btn1Key="btn1"
          btn2Key="btn2"
        />

        <TradingAction />
        <OurMissionHeros />
        <LeadershipCards />
        <AboutCards />
        <BoxesAboutSection />
      </>
    </PublicTemplate>
  );
}
