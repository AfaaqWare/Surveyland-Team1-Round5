import React from "react";
import Box from "../molecules/Box";
import { useTranslations } from "next-intl";

export default function SectionHow() {
  const t = useTranslations();
  return (
    <div>
      <Box title={t("box.title1")} text={t("box.description1")}></Box>
    </div>
  );
}
