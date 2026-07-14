"use client";
import { useTranslations } from "next-intl";
import Images from "../atoms/Images";
import TextHighlight from "../atoms/TextHighlight";
import { HeroContent } from "../molecules/HeroContent";
import { cn } from "@/lib/utils";
interface Props {
  className: string;
}
const HeroSection = ({ className }: Props) => {
  const t = useTranslations("homePage.heroSection");

  return (
    <div className="pt-10 pb-6 ds-gap-6xl ds-bg ">
      <div className="ds-container flex flex-col lg:flex-row gap-7 justify-between items-center w-full lg:h-[90vh] h-auto">
        <HeroContent
          title={t.rich("title", {
            highlight1: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            highlight2: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
          })}
          text={t("text")}
          textB1={t("cta1")}
          textB2={t("cta2")}
          className={cn(className)}
        />
        <Images
          src="/assets/images/heroimage.png"
          alt="Hero"
          width={488}
          height={482}
        />
      </div>
    </div>
  );
};

export default HeroSection;
