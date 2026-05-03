import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { useTranslations } from "next-intl";
import Floating from "@/app/animations/floating";
import Images from "../atoms/Images";
import Button from "../atoms/Button";
import { StaticImageData } from "next/image";

interface props {
  title: string;
  text: string;
  btn1: string;
  btn2?: string;
  img: StaticImageData;
}
export default function HeroSections({ title, text, btn1, btn2, img }: props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 items-center justify-between">
      <div className="flex flex-col gap-y-8 h-100  justify-center ">
        <Title variant="alt" className="text-center">
          {title}
        </Title>
        <Text size="lg" center={false} className="max-w-xl">
          {text}
        </Text>
        {/* btns */}
        <div className="flex gap-6 justify-center">
          <Button size="md">{btn1}</Button>
          {btn2 ? (
            <Button variant="outline1" size="md">
              {btn2}
            </Button>
          ) : (
            ""
          )}
        <div className="flex gap-6">
          <Button size="md">{btn1 ?? ""}</Button>
          <Button variant="outline1" size="md">
            {btn2 ?? ""}
          </Button>
        </div>
      </div>
      {/* img */}
      <Images src={img} alt="hero" width={488} height={482} />
    </div>
  );
}
