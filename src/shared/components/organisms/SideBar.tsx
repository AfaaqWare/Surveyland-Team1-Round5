"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  UserRound,
  History,
  BarChart2,
  Bell,
  SlidersHorizontal,
  Settings,
  LogOut,
  Plus
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { TokenService } from "@/services/tokenService";
import { useTranslations } from "next-intl";

export default function SideBar() {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("dashboard.sidebar");

  const NAV_ITEMS = [
    { label: t("dashboard"), icon: LayoutDashboard, href: "/dashboard" },
    { label: t("editProfile"), icon: UserRound, href: "/dashboard/profile" },
    { label: t("Create Survey"), icon: Plus, href: "/dashboard/create" },
    { label: t("surveyHistory"), icon: History, href: "/dashboard/history" },
    { label: t("savedSurveys"), icon: BarChart2, href: "/dashboard/saved" },
    { label: t("notifications"), icon: Bell, href: "/dashboard/notifications" },
    {
      label: t("surveyPreferences"),
      icon: SlidersHorizontal,
      href: "/dashboard/preferences",
    },
    {
      label: t("accountSettings"),
      icon: Settings,
      href: "/dashboard/settings",
    },
  ];

  const handleLogout = () => {
    TokenService.removeToken();
    router.replace("/sign-in");
  };

  return (
    <Sidebar
      collapsible="none"
      className="relative h-full border-none bg-transparent">
      <div className="flex flex-col h-full bg-white dark:bg-card rounded-2xl shadow-sm ml-6 mt-5 mb-5">
        <SidebarContent className="py-4 flex-1">
          <SidebarMenu>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <SidebarMenuItem key={item.href} className="px-3">
                  <SidebarMenuButton
                    isActive={isActive}
                    tooltip={item.label}
                    size="lg"
                    className={
                      isActive
                        ? "bg-[#E8F8F9] text-[#00B7C1] rounded-xl font-medium hover:bg-[#E8F8F9] hover:text-[#00B7C1] h-12"
                        : "text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 h-12"
                    }
                    render={<a href={item.href} />}>
                    <item.icon
                      size={20}
                      className={
                        isActive
                          ? "text-[#00B7C1] shrink-0"
                          : "text-gray-500 shrink-0"
                      }
                    />
                    <span className="text-[15px]">{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarContent>

        <SidebarFooter className="pb-4">
          <SidebarMenu>
            <SidebarMenuItem className="px-3">
              <SidebarMenuButton
                size="lg"
                tooltip={t("logout")}
                className="text-red-500 rounded-xl hover:bg-red-50 hover:text-red-500 h-12"
                onClick={handleLogout}>
                <LogOut size={20} className="text-red-500 shrink-0" />
                <span className="text-[15px]">{t("logout")}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}
