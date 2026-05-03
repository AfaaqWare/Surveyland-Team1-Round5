import React from "react";
import Box from "../molecules/Box";
import { useTranslations } from "next-intl";
import { sectionHowData } from "@/shared/utils/data";
import Heading from "../molecules/Heading";

export default function SectionHow() {
  const t = useTranslations();
  const data = sectionHowData;
  return (
    <div>
      <Heading
        title={t("homePage.howSection.heading")}
        subtitle={t("homePage.howSection.text")}
      />
      <ul className="flex justify-between gap-10 mt-12">
        {data.map((obj) => (
          <li key={obj.title}>
            <Box title={t(obj.title)} text={t(obj.description)}></Box>
          </li>
        ))}
      </ul>
    </div>
  );
}
