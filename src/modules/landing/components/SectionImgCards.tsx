"use client";

import Title from "@/shared/components/atoms/Title";
import ImgCard from "@/shared/components/molecules/ImgCard";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import { imgCardData } from "@/shared/utils/imgCardData";
import { useTranslations } from "next-intl";
import TextLink from "@/shared/components/atoms/TextLink";

export default function SectionImgCards() {
  const t = useTranslations("homePage.firstSection.header");

  return (
    <>
      <div className="ds-container">
        <Title variant="dark" className="capitalize font-bold text-xl pb-8">
          {t.rich("title1", {
            highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
          })}
        </Title>

        <div className="flex justify-between items-center">
          <Title variant="dark" className="capitalize font-bold text-lg">
            {t.rich("title2", {
              highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            })}
          </Title>

          <TextLink
            href="/"
            variant="black"
            className="relative font-medium after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full">
            {t("text")}
          </TextLink>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8 ds-container">
        {imgCardData.map((card) => (
          <ImgCard
            key={card.id}
            img={card.img}
            alt={card.alt}
            titleKey={card.titleKey}
            textKey={card.textKey}
            onUseTemplate={() => console.log(`clicked ${card.id}`)}
          />
        ))}
      </div>
    </>
  );
}
