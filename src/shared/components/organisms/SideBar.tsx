"use client";

import {
  LayoutDashboard,
  UserRound,
  History,
  BarChart2,
  Bell,
  SlidersHorizontal,
  Settings,
  LogOut,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { TokenService } from "@/services/tokenService";
import { useTranslations } from "next-intl";

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SideBar({ isOpen, onClose }: SideBarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("dashboard.sidebar");

  const NAV_ITEMS = [
    { label: t("dashboard"), icon: LayoutDashboard, href: "/dashboard" },
    { label: t("editProfile"), icon: UserRound, href: "/dashboard/profile" },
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
    router.replace("/");
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
    shrink-0 transition-transform duration-300
     md:translate-x-0 md:block
    fixed top-16 left-0 z-50 h-[calc(100%-4rem)] w-64
    ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
  `}
      >
        <div className="flex flex-col ds-bg rounded-2xl shadow-sm md:ml-6 md:mt-5 md:mb-5 md:h-[calc(100vh-40px)] m-3 md:m-0">
          <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3 h-12 rounded-xl text-[15px] transition-colors
                    ${
                      isActive
                        ? "bg-[#E8F8F9] text-[#00B7C1] font-medium dark:bg-[#00B7C1]/10"
                        : "ds-text-secondary hover:ds-bg-form"
                    }`}
                >
                  <item.icon
                    size={20}
                    className={
                      isActive ? "text-[#00B7C1] shrink-0" : "shrink-0"
                    }
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
          <div className="pb-4 px-3">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 h-12 rounded-xl text-[15px] text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
            >
              <LogOut size={20} className="shrink-0" />
              <span>{t("logout")}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
