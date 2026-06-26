import React from "react";
import AdminSidebar from "@/shared/components/organisms/AdminSidebar";
interface Props {
  children: React.ReactNode;
}
export default function layout({ children }: Props) {
  return (
    <div>
      <AdminSidebar />
      {children}
    </div>
  );
}
