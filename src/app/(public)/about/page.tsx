"use client";
import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { SmallBox } from "@/shared/components/molecules/SmallBox";
import imgHero from "../../../assets/images/aboutimage.svg";
import { AboutData } from "@/modules/landing/utils/data";
import { useTranslations } from "next-intl";
import AboutCards from "@/modules/landing/components/AboutCards";
export default function page() {
  return (
    <PublicTemplate>
      <TradingAction />
      <AboutCards />  {/* Mohamed Nawsany */}
    </PublicTemplate>
  );
}
