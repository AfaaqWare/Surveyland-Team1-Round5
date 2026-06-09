"use client";
import { useDashboardStats } from "../hooks/useDashboardStats";
import ActionsGrid from "./organisms/ActionsGrid";
import DashboardHeader from "./organisms/DashboardHeader";
import StatusRow from "./organisms/StatusRow";
import SurveyStatusChart from "./organisms/SurveyStatusChart";

export default function DashboardPageTemplate() {
    const { dashboardStats, isLoading, isError } = useDashboardStats();

  return (
    <div className="flex flex-col gap-6 p-6">
      <DashboardHeader />
      <StatusRow
        dashboardStats={dashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
      <SurveyStatusChart
        dashboardStats={dashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
      <ActionsGrid />
    </div>
  );
}
