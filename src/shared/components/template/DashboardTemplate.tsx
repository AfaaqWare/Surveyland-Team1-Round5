import { ReactNode } from "react";
import DashboardNavbar from "../organisms/DashboardNavbar";
import SideBar from "../organisms/SideBar";
import { SidebarProvider } from "@/components/ui/sidebar";

interface Props {
  children: ReactNode;
}
export default function DashboardTemplate({ children }: Props) {
  return (
    <SidebarProvider>
      <div className="flex flex-col w-full min-h-screen ds-bg-alt">
        <DashboardNavbar showSidebar />
        <div className="flex flex-1 overflow-hidden">
          <div className="hidden md:block shrink-0">
            <SideBar />
          </div>
          <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}