"use client";
import Card from "@/components/molecules/Card";
import { cardData } from "@/utils/cardData";
import {
  cardImage1,
  cardImage2,
  cardImage3,
  cardImage4,
} from "@/assets/images/images";

export default function CardGrid() {
  const images = [cardImage1, cardImage2, cardImage3, cardImage4];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
      {cardData.map((card, index) => (
        <Card
          key={card.id}
          title={card.titleKey}
          text={card.textKey}
          image={images[index]}
        />
      ))}
    </div>
  );
}
