import ProtectedRoute from "@/guards/protectedRoute";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";
import { ReactNode } from "react";
import { ENV } from "@/config/env";
interface Props {
  children: ReactNode;
}
export default function layout({ children }: Props) {
  const disabbledGuards = ENV.DISABLE_DASHBOARD_PROTECTION;
  if (disabbledGuards) {
    return <DashboardTemplate>{children}</DashboardTemplate>;
  }
  return (
    <ProtectedRoute>
      <DashboardTemplate>{children}</DashboardTemplate>
    </ProtectedRoute>
  );
}
