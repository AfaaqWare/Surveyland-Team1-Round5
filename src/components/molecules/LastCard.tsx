"use client";
import { useTranslations } from "next-intl";
import { lastCardData } from "@/utils/cardData";
import { img1, img2, img3, img4 } from "../../assets/images/images";
import Text from "@/components/atoms/Text";
import Title from "@/components/atoms/Title";
import Images from "@/components/atoms/Images";
import Button from "@/components/atoms/Button";

const images = [img1, img2, img3, img4];

export default function LastCard() {
  const t = useTranslations();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
      {lastCardData.map((card, index) => (
        <div
          key={card.id}
          className="ds-rounded-2xl py-8 px-4 ds-bg ds-shadow-lg space-y-6 h-fit w-fit"
        >
          <Images
            src={images[index]}
            alt={`card-${card.id}`}
            width={280}
            height={200}
            className="ds-rounded-lg w-full h-50 object-cover"
          />
          <div className="flex flex-col gap-y-4 h-fit w-70 p-0">
            <Title
              size="md"
              center
              className="w-full font-semibold text-lg leading-[100%] tracking-normal align-middle h-7"
            >
              {t(card.titleKey)}
            </Title>
            <Text variant="disabled" center>
              {t(card.textKey)}
            </Text>
          </div>
          <Button
            className="w-50 h-10"
            variant="primary"
            size="md"
            isRounded={false}
            center
          >
            {t(card.btnKey)}
          </Button>
        </div>
      ))}
    </div>
  );
}
