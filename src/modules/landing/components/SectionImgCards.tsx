"use client";

import ImgCard from "@/shared/components/molecules/ImgCard";
import { imgCardData } from "@/shared/utils/imgCardData";
import Heading from "@/shared/components/molecules/Heading";
export default function SectionImgCards() {
  return (
    <>
      <Heading
        title="How It Works"
        subtitle="Get started in just 3 simple steps"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5  mt-10">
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
