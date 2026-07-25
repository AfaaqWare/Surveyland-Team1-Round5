// "use client";

import ProtectedRoute from "@/guards/protectedRoute";
import SurveysPageTemplate from "@/modules/surveys/SurveysPageTemplate";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";
// import { useSearchParams } from "next/navigation";

export default function Page() {
  // const searchParams = useSearchParams();
  // const filter = searchParams.get("filter");
  return (
    <ProtectedRoute>
      <DashboardTemplate>
        <SurveysPageTemplate />
      </DashboardTemplate>
    </ProtectedRoute>
  );
}
