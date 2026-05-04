"use client";
import ReverseHeros from "@/shared/components/organisms/ReverseHero";
import { OurMissionImg } from "../../../assets/images/images";
import { useTranslations } from "next-intl";
import { AboutData } from "../utils/data";
export default function OurMissionHeros() {
  const t = useTranslations();
  const { title, text, btn } = AboutData[2];
  return (
    <>
      <ReverseHeros
        title={t("aboutPage.heroSection2.title")}
        text={t("aboutPage.heroSection2.text")}
        btn1={t("aboutPage.heroSection2.btn")}
        img={OurMissionImg}
        withShape={true}
      ></ReverseHeros>
    </>
  );
}
