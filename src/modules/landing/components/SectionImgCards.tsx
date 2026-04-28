"use client";

import ImgCard from "@/shared/components/molecules/ImgCard";
import { imgCardData } from "@/shared/utils/imgCardData";

export default function SectionImgCards() {
  return (
    <div className="grid grid-cols-4 gap-6 mt-4">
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
  );
}
