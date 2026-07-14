import Title from "../atoms/Title";
import Text from "../atoms/Text";
import Images from "../atoms/Images";
import Button from "../atoms/Button";
import { StaticImageData } from "next/image";
interface props {
  title: React.ReactNode;
  text: string;
  btn1: string;
  btn2?: string;
  img: StaticImageData;
}
export default function HeroSections({ title, text, btn1, btn2, img }: props) {
  return (
    <div className=" ds-bg">
      <div className="ds-container flex items-center justify-between md:flex-row flex-col min-h-[90vh]">
        <div className="">
          <Title className="w-full">{title}</Title>
          <Text size="lg" center={false} className="max-w-md my-10">
            {text}
          </Text>
          {/* btns */}
          <div className="flex gap-5">
            <Button size="md">{btn1 ?? ""}</Button>
            <Button variant="outline1" size="md">
              {btn2 ?? ""}
            </Button>
          </div>
        </div>
        {/* img */}
        <Images src={img} alt="hero" width={400} height={400} />
      </div>
    </div>
  );
}
