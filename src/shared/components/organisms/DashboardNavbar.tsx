"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  UserRound,
  LogOut,
  UserCircle,
  Menu,
} from "lucide-react";
import Logo from "../atoms/logo";
import { Routes } from "@/shared/utils/routes";
import { useTranslations } from "next-intl";
import { TokenService } from "@/services/tokenService";
import { useGetProfile } from "@/modules/profile/hooks/useGetProfile";
import { useProfileContext } from "@/providers/ProfileProvider";
import { ThemeToggle } from "../atoms/ThemeButton";

interface DashboardNavbarProps {
  showSidebar?: boolean;
  onSidebarToggle?: () => void;
}

export default function DashboardNavbar({
  showSidebar = false,
  onSidebarToggle,
}: DashboardNavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const t = useTranslations();
  const { data } = useGetProfile();
  const { avatarUrl, setAvatarUrl } = useProfileContext();

  const displayImage =
    avatarUrl ??
    (data?.image && !data.image.includes("empty-user") ? data.image : null);

  const handleLogout = () => {
    TokenService.removeToken();
    setAvatarUrl(null);
    router.replace("/");
  };

  return (
    <nav className="w-full h-16 ds-bg ds-shadow-sm flex items-center px-4 z-10 py-10">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          {showSidebar && (
            <button
              onClick={onSidebarToggle}
              className="p-2 rounded-full hover:ds-bg-form transition-colors ds-text-secondary hover:ds-text-primary">
              <Menu size={20} />
            </button>
          )}
          <Logo />
        </div>

        {/* Hide nav links on mobile */}
        <div className="hidden lg:flex items-center gap-8">
          {Routes.map((route) => (
            <a
              key={route.id}
              href={route.path}
              className="ds-text-md ds-text-secondary hover:ds-text-alt transition-colors">
              {t(route.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button className="relative p-2 rounded-full hover:ds-bg-form transition-colors">
            <Bell size={20} className="ds-text-secondary" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Hide name on mobile */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen((p) => !p)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="hidden sm:block ds-text-sm font-medium ds-text-primary">
                {data?.name ?? ""}
              </span>
              {displayImage ? (
                <img
                  src={displayImage}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full ds-bg-form flex items-center justify-center">
                  <UserRound size={16} className="ds-text-secondary" />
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
