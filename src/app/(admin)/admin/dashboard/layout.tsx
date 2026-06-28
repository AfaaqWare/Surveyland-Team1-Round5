import AdminTemplate from "@/modules/admin/template/AdminTemplate";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminTemplate>{children}</AdminTemplate>;
}
