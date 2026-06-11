"use client";

import { useEffect, useState } from "react";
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
import NavLink from "../atoms/navbar/NavLink";
import { Routes } from "@/shared/utils/routes";
import { useTranslations } from "next-intl";
import { TokenService } from "@/services/tokenService";
import { useGetProfile } from "@/modules/profile/hooks/useGetProfile";
import { useProfileContext } from "@/providers/ProfileProvider";
import { ThemeToggle } from "../atoms/ThemeButton";
import Images from "../atoms/Images";
import Button from "../atoms/Button";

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

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const displayImage =
    avatarUrl ??
    (data?.image && !data.image.includes("empty-user") ? data.image : null);

  const handleLogout = () => {
    TokenService.removeToken();
    setAvatarUrl(null);
    router.replace("/");
  };

  return (
    <nav className="ds-bg shadow-sm fixed top-0 z-50 h-20 w-full">
      <div className="ds-container mx-auto flex items-center justify-between py-2 sm:px-10 md:px-0 md:py-4 h-full">
        <div className="flex items-center gap-2">
          {showSidebar && (
            <div className="md:hidden">
              <Button
                variant="ghost"
                center={false}
                size="sm"
                onClick={onSidebarToggle}
                className="p-2 rounded-full hover:ds-bg-form ds-text-secondary hover:ds-text-primary"
              >
                <Menu size={20} />
              </Button>
            </div>
          )}
          <Logo />
        </div>

        <ul className="text-light hidden items-center gap-6 text-base font-medium md:flex">
          {Routes.map((route) => (
            <li key={route.id}>
              <NavLink to={route.path}>{t(route.key)}</NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <Button
            variant="ghost"
            center={false}
            size="sm"
            className="relative p-2 rounded-full hover:ds-bg-form"
          >
            <Bell size={20} className="ds-text-secondary" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </Button>

          <div className="relative">
            <Button
              variant="ghost"
              center={false}
              size="sm"
              onClick={() => setDropdownOpen((p) => !p)}
              className="flex items-center gap-2 hover:opacity-80"
            >
              <span className="hidden sm:block text-base font-medium ds-text-primary">
                {data?.name ?? ""}
              </span>
              {mounted && displayImage ? (
                <Images
                  src={displayImage}
                  alt="avatar"
                  width={32}
                  height={32}
                  className="rounded-full object-cover shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full ds-bg-form flex items-center justify-center shrink-0">
                  <UserRound size={16} className="ds-text-secondary" />
                </div>
              )}
              <ChevronDown
                size={16}
                className={`ds-text-secondary transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </Button>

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
                    className="flex items-center gap-3 px-4 py-3 ds-text-sm ds-text-secondary hover:ds-bg-form transition-colors"
                  >
                    <UserCircle size={16} />
                    {t("dashboard.navbar.editProfile")}
                  </a>
                  <div className="h-px ds-bg-form mx-3" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 ds-text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} />
                    {t("dashboard.navbar.logout")}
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
