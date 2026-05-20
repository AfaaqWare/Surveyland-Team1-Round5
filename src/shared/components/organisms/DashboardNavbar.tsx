"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, ChevronDown, UserRound, LogOut, UserCircle } from "lucide-react";
import Logo from "../atoms/logo";
import { Routes } from "@/shared/utils/routes";
import { useTranslations } from "next-intl";
import { TokenService } from "@/services/tokenService";
import { useGetProfile } from "@/modules/profile/hooks/useGetProfile";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardNavbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const t = useTranslations();
  const { data } = useGetProfile();

  const handleLogout = () => {
    TokenService.removeToken();
    router.replace("/sign-in");
  };

  return (
    <nav className="w-full h-20 ds-bg ds-shadow-sm flex items-center px-6 z-10">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="ds-text-secondary hover:ds-text-primary" />
          <Logo />
        </div>

        <div className="hidden lg:flex items-center gap-8">
          {Routes.map((route) => (
            <a
              key={route.id}
              href={route.path}
              className="ds-text-sm ds-text-secondary hover:ds-text-alt transition-colors">
              {t(route.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-full hover:ds-bg-form transition-colors">
            <Bell size={20} className="ds-text-secondary" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* User dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen((p) => !p)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="hidden sm:block ds-text-sm font-medium ds-text-primary">
                {data?.name ?? ""}
              </span>

              {data?.image ? (
                <img
                  src={data.image.replace("https://", "http://")}
                  alt="avatar"
                  className="w-9 h-9 rounded-full object-cover"
                />
              ) : (
                <div className="w-9 h-9 rounded-full ds-bg-form flex items-center justify-center">
                  <UserRound size={18} className="ds-text-secondary" />
                </div>
              )}

              <ChevronDown
                size={16}
                className={`ds-text-secondary transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown menu */}
            {dropdownOpen && (
              <>
                {/* Backdrop */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 ds-bg ds-rounded-lg ds-shadow-md border border-gray-100 dark:border-gray-700 z-50 overflow-hidden">
                  <a
                    href="/dashboard/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 ds-text-sm ds-text-secondary hover:ds-bg-form transition-colors">
                    <UserCircle size={16} />
                    Edit Profile
                  </a>
                  <div className="h-px ds-bg-form mx-3" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 ds-text-sm text-red-500 hover:bg-red-50 transition-colors">
                    <LogOut size={16} />
                    Log out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
