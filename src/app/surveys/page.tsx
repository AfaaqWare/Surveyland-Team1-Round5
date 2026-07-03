import SurveysPageTemplate from "@/modules/surveys/SurveysPageTemplate";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";

export default function Page() {
  return (
    <DashboardTemplate>
      <SurveysPageTemplate />
    </DashboardTemplate>
  );
}
