import React from "react";
import SurveyList from "@/modules/surveys/components/organisms/SurveyList";

export default function Page() {  // ← capital P
  return (
    <div className="ds-container ds-py-lg">
      <SurveyList />
    </div>
  );
}