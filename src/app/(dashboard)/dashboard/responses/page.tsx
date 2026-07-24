"use client";
import HeaderDashboard from "@/modules/dashboard/components/molecules/HeaderDashboard";
import AdminStatsRow from "@/modules/admin/components/organisms/AdminStatsRow";
import { useAdminDashboardStats } from "@/modules/admin/hooks/useAdminDashboardStats";

export default function Page() {
  const { adminDashboardStats, isLoading, isError } = useAdminDashboardStats();
  return (
    <div>
      <HeaderDashboard
        text="dashboard.responses.view"
        title="dashboard.responses.title"
        isBtn={false}
      />
      <AdminStatsRow
        adminDashboardStats={adminDashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
    </div>
  );
}
