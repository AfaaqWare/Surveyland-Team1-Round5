import Title from "../atoms/Title";
import TextHighlight from "../atoms/TextHighlight";
import CTAButtons from "./CTAButtons";
import Text from "../atoms/Text";
import { cn } from "@/lib/cn";
interface Props {
  title: React.ReactNode;
  text: string;
  textB1: string;
  textB2: string;
  width?: number;
  height?: number;
}
export const HeroContent = ({
  title,
  text,
  textB1,
  textB2,
  width,
  height,
}: Props) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 ",
        height && `h-[${height}px]`,
        width && `w-[${width}px]`,
      )}
    >
      <Title
        variant="dark"
        className="leading-normal font-semibold  w-[77%] md:w-full"
      >
        {title}
      </Title>
      <Text size="lg" center={false} className="w-114 h-22.5">
        {text}
      </Text>
      <CTAButtons textB1={textB1} textB2={textB2} />
    </div>
  );
};
