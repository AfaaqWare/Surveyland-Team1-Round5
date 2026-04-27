"use client";
import { useTranslations } from "next-intl";
import Images from "../atoms/Images";
import TextHighlight from "../atoms/TextHighlight";
import { HeroContent } from "../molecules/HeroContent";

const HeroSection = () => {
  const t = useTranslations("hero");

  return (
    <div className="flex pt-10   pb-6 mt-20 ds-gap-6xl">
      <HeroContent
        title={
          t.rich("title", {
            highlight1: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            highlight2: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
          })
        }
        text={t("text")}
        textB1={t("cta1")}
        textB2={t("cta2")}
        width={640}
        height={402}
      />
      <Images
        src="/assets/images/heroimage.png"
        alt="Hero"
        width={488}
        height={482}
      />
    </div>
  );
};

export default HeroSection;
