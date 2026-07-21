"use client";

import {
  Users,
  ClockCheck,
  ClipboardList,
  SquarePen,
  Send,
  Lock,
  ChartPie,
  ChartLine,
  User,
  LogOut,
} from "@/assets/icons/icons";
import { useState } from "react";
import SidebarItem from "../molecules/SidebarItem";
import { useTranslations } from "next-intl";

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const t = useTranslations("dashboard.sidebar");

  const menu = [
    {
      label: t("userMagagement"),
      children: [
        { icon: <Users />, label: t("dashboard"), route: "/admin/dashboard" },
        { icon: <ClockCheck />, label: t("rolesPermission"), route: "/admin/dashboard/manageUsers" },
      ],
    },
    {
      label: t("surveyManagement"),
      children: [
        {
          icon: <ClipboardList />,
          label: t("allSurveys"),
          route: "/surveys",
        },
        {
          icon: <SquarePen />,
          label: t("draftSurveys"),
          route: "/draft-surveys",
        },
        {
          icon: <Send />,
          label: t("publishedSurveys"),
          route: "/published-surveys",
        },
        { icon: <Lock />, label: t("closedSurveys"), route: "/closed-surveys" },
      ],
    },
    {
      label: t("ResponoseManagement"),
      children: [
        { icon: <ChartPie />, label: t("responses"), route: "/dashboard/responses" },
        { icon: <ChartLine />, label: t("analytics"), route: "/analytics" },
      ],
    },
  ];

  return (
    <aside
      className={`ds-bg flex flex-col justify-between transition-all h-full ${
        collapsed ? "w-20" : "w-64" 
      }`}>
      {/* Header / Profile */}
      <div className="p-4 flex items-center justify-between border-b border-b-md">
        {!collapsed && (
          <div>
            <p className="font-semibold">{t("username")}</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500">
          ☰
        </button>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-1 border-b border-b-md flex flex-col gap-3">
        {menu.map((item) => (
          <div key={item.label} className="flex flex-col gap-2">
            <p className="ds-text-sidebar font-semibold text-xs leading-none">
              {item.label}
            </p>
            {item.children.map((child) => (
              <SidebarItem
                key={child.route}
                label={child.label}
                href={child.route}
                icon={child.icon}
                collapsed={collapsed}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 space-y-1">
        <div className="flex flex-col gap-2">
          <p className="ds-text-sidebar font-semibold text-xs leading-none">
            {t("others")}
          </p>
          <SidebarItem
            label={t("profile")}
            href="/profile"
            icon={<User />}
            collapsed={collapsed}
          />
          <SidebarItem
            label={t("logout")}
            href="/logout"
            icon={<LogOut />}
            collapsed={collapsed}
          />
        </div>
      </div>
    </aside>
  );
}
