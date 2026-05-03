"use client";
import SmallBox from "../molecules/SmallBox";
import { useTranslations } from "next-intl";
import { TradingActionData } from "@/shared/utils/data";
import Title from "../atoms/Title";
import TextHighlight from "../atoms/TextHighlight";

export default function TradingAction() {
  const t = useTranslations();

  return (
    <section className="py-12 md:py-20 flex flex-col items-center justify-center">
      <div className="flex flex-col items-start gap-10">
        <Title
          size="md"
          variant="dark"
          center={false}
          className="text-start p-0"
        >
          {t("aboutPage.secondSection.titleSection")}{" "}
          {/* <TextHighlight>{t("TradingAction.titlePart2")}</TextHighlight> */}
        </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TradingActionData.map((item) => (
            <SmallBox
              key={item.id}
              value={t(TradingActionData[0].valueKey)}
              label={t(TradingActionData[0].labelKey)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
