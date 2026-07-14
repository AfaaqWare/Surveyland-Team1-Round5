"use client";
import HeaderDashboard from "@/modules/dashboard/components/molecules/HeaderDashboard";
import AdminStatsRow from "@/modules/admin/components/organisms/AdminStatsRow";
import { useAdminDashboardStats } from "@/modules/admin/hooks/useAdminDashboardStats";

export default function page() {
  const { adminDashboardStats, isLoading, isError } = useAdminDashboardStats();
  return (
    <div>
      <HeaderDashboard
        text="View and mange all survey submissions"
        title="Responses"
      />
      <AdminStatsRow
        adminDashboardStats={adminDashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
    </div>
  );
}
