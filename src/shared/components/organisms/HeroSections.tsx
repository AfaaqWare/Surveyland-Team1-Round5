import Images from "../atoms/Images";
import { cn } from "@/lib/cn";
import Text from "../atoms/Text";
import Title from "../atoms/Title";
import Button from "../atoms/Button";
import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
interface Props {
  title: React.ReactNode;
  text: string;
  image: string | StaticImageData;
  alt: string;
  primaryBtn?: string;
  secondaryBtn?: string;
  imagePosition?: "left" | "right";
  textAlign?: "left" | "center";
  imageBorder?: boolean;
}
export default function HeroSections({
  title,
  text,
  image,
  alt,
  primaryBtn,
  secondaryBtn,
  imagePosition,
  textAlign,
  imageBorder,
}: Props) {
  const t = useTranslations();
  return (
    <section
      className={cn(
        "ds-container grid md:grid-cols-2 justify-between items-center gap-5 h-[90vh]",
        imagePosition === "left" && "md:[&>*:first-child]:order-2",
      )}
    >
      <div
        className={cn(
          "space-y-6",
          textAlign === "center" && "text-center mx-auto max-w-xl",
        )}
      >
        <Title>{title}</Title>
        <Text center={false} className="ds-hero-text-width">
          {t(text)}
        </Text>
        <div className="flex gap-5">
          {primaryBtn && (
            <Button size="md" className="font-bold">
              {t(primaryBtn)}
            </Button>
          )}
          {secondaryBtn && (
            <Button variant="outline1" size="md" className="font-bold">
              {t(secondaryBtn)}
            </Button>
          )}
        </div>
      </div>
      <div
        className={cn(
          "relative w-full h-87",
          imageBorder && "p-2 border-4 border-teal-400 rounded-3xl",
        )}
      >
        <Images src={image} alt={alt} width={370} height={370} />
      </div>
    </section>
  );
}
