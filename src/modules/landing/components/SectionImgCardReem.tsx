"use client";

import ImgCard from "@/shared/components/molecules/ImgCard";
import { imgCardDataReem } from "@/shared/utils/imgCardDataReem";

export default function SectionImgCardReem() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 ds-container">
      {imgCardDataReem.map((card) => (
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
