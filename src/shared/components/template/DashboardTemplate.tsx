"use client";

import { useState } from "react";
import { ReactNode } from "react";
import DashboardNavbar from "../organisms/DashboardNavbar";
import SideBar from "../organisms/SideBar";
import AdminSidebar from "../organisms/AdminSidebar";
import { AuthService } from "@/services/authService";
import { ROLES } from "@/shared/utils/constants";
interface Props {
  children: ReactNode;
}

export default function DashboardTemplate({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const role = AuthService.getRole();
  return (
    <div className="flex flex-col w-full min-h-screen ds-bg-alt">
      <DashboardNavbar
        showSidebar
        onSidebarToggle={() => setSidebarOpen((p) => !p)}
      />
      <div className="flex flex-1">
        <div className="flex flex-col h-full sticky top-20 self-start">
          {role === ROLES.ADMIN ? (
            <AdminSidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          ) : (
            <SideBar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          )}
        </div>
        <main className="flex-1 min-w-0 pt-20 p-3">{children}</main>{" "}
      </div>
    </div>
  );
}
