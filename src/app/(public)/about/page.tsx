"use client";
import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { SmallBox } from "@/shared/components/molecules/SmallBox";
import imgHero from "../../../assets/images/aboutimage.svg";
import { AboutData } from "@/modules/landing/utils/data";
import { useTranslations } from "next-intl";
import ThirdHero from "@/modules/about/components/organisms/ThirdHero";
import SectionHow from "@/shared/components/organisms/SectionHow";
export default function page() {
  return (
    <PublicTemplate>
      <TradingAction />
      <SectionHow />
      <ThirdHero />
    </PublicTemplate>
  );
}
