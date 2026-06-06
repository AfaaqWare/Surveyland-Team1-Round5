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
      <div className="flex flex-1 pt-20 overflow-hidden h-screen">
        <div className="hidden md:flex flex-col h-full sticky top-20 self-start">
          {role === ROLES.ADMIN ? (
            <AdminSidebar />
          ) : (
            <>
              <SideBar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
              <div className="md:hidden">
                <SideBar
                  isOpen={sidebarOpen}
                  onClose={() => setSidebarOpen(false)}
                />
              </div>
            </>
          )}
        </div>
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
