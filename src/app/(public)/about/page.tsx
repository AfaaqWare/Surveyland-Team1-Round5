"use client";
import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { SmallBox } from "@/shared/components/molecules/SmallBox";
import imgHero from "../../../assets/images/aboutimage.svg";
import HeroSections from "@/shared/components/organisms/HeroSections";
import { AboutData } from "@/modules/landing/utils/data";
import { useTranslations } from "next-intl";
import AboutCards from "@/modules/landing/components/AboutCards";
import BoxesAboutSection from "@/modules/landing/components/BoxesAboutSection";
import ThirdHero from "@/modules/landing/components/ThirdHero";
import OurMissionHeros from "@/modules/landing/components/OurMissionHeros";
import LeadershipCards from "@/modules/landing/components/LeadershipCards";
export default function Page() {
  const t = useTranslations();

  return (
    <PublicTemplate>
      <>
        <HeroSections
          title={t(AboutData[0].title)}
          text={t(AboutData[0].text)}
          btn1={t(AboutData[0].btn1 ?? "")}
          btn2={t(AboutData[0].btn2 ?? "")}
          img={imgHero}
        ></HeroSections>
        <TradingAction />
        <OurMissionHeros />
        <SmallBox
          value="$45,345,654"
          label="All Time Trade Value"
          className="mt-10"
        />
        <LeadershipCards/>
        <AboutCards /> {/* Mohamed Nawsany */}
        <ThirdHero />
        <BoxesAboutSection />
      </>
    </PublicTemplate>
  );
}
