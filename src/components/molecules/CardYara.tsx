import { yaraCards } from "@/utils/data";
import Card from "./Card";

export default function CardYara() {
  return (
    <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
      {yaraCards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          text={card.text}
          image={card.img}
        />
      ))}
    </div>
  );
}
