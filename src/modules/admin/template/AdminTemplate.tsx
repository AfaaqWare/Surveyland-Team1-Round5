"use client";

import { useState } from "react";
import { ReactNode } from "react";
import DashboardNavbar from "@/shared/components/organisms/DashboardNavbar";
import AdminSidebar from "../components/organisms/AdminSidebar";

interface Props {
  children: ReactNode;
}

export default function AdminTemplate({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col w-full min-h-screen ds-bg-alt">
      <DashboardNavbar
        showSidebar
        onSidebarToggle={() => setSidebarOpen((p) => !p)}
      />
      <div className="flex flex-1 pt-20 overflow-hidden h-screen">
        <div className="hidden md:flex flex-col h-full sticky top-20 self-start">
          <AdminSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        </div>
        <div className="md:hidden">
          <AdminSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        </div>
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
