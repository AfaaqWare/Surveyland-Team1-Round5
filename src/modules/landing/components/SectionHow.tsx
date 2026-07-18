import React from "react";
import Box from "@/shared/components/molecules/Box";
import { useTranslations } from "next-intl";
import { sectionHowData } from "@/modules/landing/utils/data";
import Heading from "../../../shared/components/molecules/Heading";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

export default function SectionHow() {
  const t = useTranslations();
  const data = sectionHowData;
  return (
    <div className="py-28 ds-container">
      <Heading
        title={t.rich("homePage.howSection.heading", {
          highlight1: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
        subtitle={t("homePage.howSection.text")}
      />
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-7 mt-15">
        {data.map((obj) => (
          <li key={obj.title}>
            <Box title={t(obj.title)} text={t(obj.description)}></Box>
          </li>
        ))}
      </ul>
    </div>
  );
}
