"use client";
import { useDashboardStats } from "../hooks/useDashboardStats";
import ActionsGrid from "./organisms/ActionsGrid";
import DashboardHeader from "./organisms/DashboardHeader";
import RecentSurveysTable from "./organisms/RecentSurveysTable";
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <RecentSurveysTable />
        </div>
        {/* Right column */}
        <div className="flex flex-col gap-6">
          <SurveyStatusChart
            dashboardStats={dashboardStats}
            isLoading={isLoading}
            isError={isError}
          />
          <ActionsGrid />
        </div>
      </div>
    </div>
  );
}
