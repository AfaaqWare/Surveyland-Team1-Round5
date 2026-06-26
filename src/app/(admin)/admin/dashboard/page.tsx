"use client";

import AdminRecentResponsesList from "@/modules/admin/components/organisms/AdminRecentResponsesList";
import AdminRecentSurveysTable from "@/modules/admin/components/organisms/AdminRecentSurveysTable";
import AdminStatsRow from "@/modules/admin/components/organisms/AdminStatsRow";
import { useAdminDashboardStats } from "@/modules/admin/hooks/useAdminDashboardStats";
import ActionsGrid from "@/modules/dashboard/components/organisms/ActionsGrid";
import DashboardHeader from "@/modules/dashboard/components/organisms/DashboardHeader";
import SurveyStatusChart from "@/modules/dashboard/components/organisms/SurveyStatusChart";

export default function AdminDashboardPage() {
  const { adminDashboardStats, isLoading, isError } = useAdminDashboardStats();
  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader />
      <AdminStatsRow
        adminDashboardStats={adminDashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SurveyStatusChart
          dashboardStats={adminDashboardStats}
          isLoading={isLoading}
          isError={isError}
        />
        <AdminRecentSurveysTable
          totalResponses={adminDashboardStats.totalResponses}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AdminRecentResponsesList />
        <SurveyStatusChart
          dashboardStats={adminDashboardStats}
          isLoading={isLoading}
          isError={isError}
        />
        <div />
      </div>
      <ActionsGrid />
    </div>
  );
}
