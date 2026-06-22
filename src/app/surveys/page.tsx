import SurveyList from "@/modules/dashboard/surveys/components/organisms/SurveyList";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";
export default function Page() {
  // ← capital P
  return (
    <DashboardTemplate>
      <div className="ds-container ds-py-lg">
        <SurveyList />
      </div>
    </DashboardTemplate>
  );
}
