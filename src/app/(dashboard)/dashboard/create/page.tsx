import React from "react";
import DashboardHeader from "@/modules/dashboard/components/molecules/dashboard-header";
import AddCoverBtn from "@/modules/dashboard/components/molecules/add-cover-btn";
import TitleEditor from "@/modules/dashboard/components/molecules/title-editor";
import QuestionSelector from "@/modules/dashboard/components/molecules/question-selector";
import { useTranslations } from "next-intl";

export default function page() {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-11 items-start ">
      <DashboardHeader title={t("dashboard.header.title")} />
      <AddCoverBtn />
      <TitleEditor />
      <QuestionSelector />
    </div>
  );
}
