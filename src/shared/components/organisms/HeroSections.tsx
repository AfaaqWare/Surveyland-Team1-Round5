"use client";

import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import Images from "../atoms/Images";
import Button from "../atoms/Button";
import TextHighlight from "../atoms/TextHighlight";
import { cn } from "@/lib/cn";

interface HeroSectionsProps {
  namespace: string;
  img: StaticImageData;
  btn1Key?: string;
  btn2Key?: string;
  className?: string;
}

export default function HeroSections({
  namespace,
  img,
  btn1Key = "cta1",
  btn2Key = "cta2",
  className,
}: HeroSectionsProps) {
  const t = useTranslations(namespace);

  return (
    <div className={cn("ds-bg", className)}>
      <div className="ds-bg ds-container flex items-center justify-between md:flex-row flex-col min-h-[90vh]">
        <div>
          <Title className="w-full">
            {t.rich("title", {
              highlight1: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
              highlight2: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            })}
          </Title>
          <Text size="lg" center={false} className="max-w-md my-10">
            {t("text")}
          </Text>
          <div className="flex gap-5">
            <Button size="md">{t(btn1Key)}</Button>
            <Button variant="outline1" size="md">
              {t(btn2Key)}
            </Button>
          </div>
        </div>
        <Images src={img} alt="hero" width={400} height={400} />
      </div>
    </div>
  );
}
