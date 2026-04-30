import React from "react";
import Box from "../molecules/Box";
import { useTranslations } from "next-intl";
import { sectionHowData } from "@/shared/utils/data";

export default function SectionHow() {
  const t = useTranslations();
  const data = sectionHowData;
  return (
    <div>
      <ul>
        {data.map((obj) => (
          <li key={obj.title}>
            <Box title={t(obj.title)} text={t(obj.description)}></Box>
          </li>
        ))}
      </ul>
    </div>
  );
}
