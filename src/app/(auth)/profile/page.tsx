import ProfileTemplate from "@/modules/profile/components/template/ProfileTemplate";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";
export default function page() {
  return (
    <DashboardTemplate>
      <ProfileTemplate />
    </DashboardTemplate>
  );
}
