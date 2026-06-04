import React from "react";
import DashboardHeader from "@/modules/dashboard/components/molecules/dashboard-header";
import AddCoverBtn from "@/modules/dashboard/components/molecules/add-cover-btn";
import TitleEditor from "@/modules/dashboard/components/molecules/title-editor";
import QuestionSelector from "@/modules/dashboard/components/molecules/question-selector";

export default function page() {
  return (
    <div className="flex flex-col gap-11 items-start ">
      <DashboardHeader title="Choose the type of question  in Survey" />
      <AddCoverBtn />
      <TitleEditor />
      <QuestionSelector />
    </div>
  );
}
