import Title from "../atoms/Title";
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
  className?: string;
}
export const HeroContent = ({
  title,
  text,
  textB1,
  textB2,
  className,
}: Props) => {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <Title variant="dark" className="leading-normal font-semibold  ">
        {title}
      </Title>
      <Text size="lg" center={false} className=" h-22.5">
        {text}
      </Text>
      <CTAButtons textB1={textB1} textB2={textB2} />
    </div>
  );
};
