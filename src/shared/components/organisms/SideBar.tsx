// components/organisms/Sidebar.tsx
"use client";

import { useState } from "react";
import SidebarItem from "../molecules/SidebarItem";
import {
  LayoutDashboard,
  ClipboardList,
  PlusSquare,
  PieChart,
  User,
  LogOut,
} from "lucide-react";

type UserType = {
  name: string;
  role: string;
  avatar?: string;
};

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const menu = [
    { label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard /> },
    { label: "My Surveys", href: "/surveys", icon: <ClipboardList /> },
    { label: "Create Survey", href: "/dashboard/create", icon: <PlusSquare /> },
    {
      label: "Responses",
      href: "/dashboard/responses",
      icon: <ClipboardList />,
    },
    { label: "Analytics", href: "/dashboard/analytics", icon: <PieChart /> },
  ];

  return (
    <aside
      className={` border-r ds-bg flex flex-col justify-between  transition-all h-[calc(100vh-80px)]
        
      ${collapsed ? "w-20" : "w-60"}
      `}
    >
      {/* Top */}
      <div>
        {/* Header / Profile */}
        <div className="p-4 flex items-center justify-between">
          {!collapsed && (
            <div>
              <p className="font-semibold"></p>
              <p className="text-xs text-gray-500"></p>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500"
          >
            ☰
          </button>
        </div>

        {/* Menu */}
        <nav className="mt-4 space-y-1 px-2">
          {menu.map((item) => (
            <SidebarItem
              key={item.href}
              label={item.label}
              href={item.href}
              icon={item.icon}
              collapsed={collapsed}
            />
          ))}
        </nav>
      </div>

      {/* Bottom */}
      <div className="p-3 border-t space-y-2">
        <SidebarItem
          label="profile"
          href="/profile"
          icon={<User />}
          collapsed={collapsed}
        />
        <SidebarItem
          label="Logout"
          href="/logout"
          icon={<LogOut color="red" />}
          collapsed={collapsed}
          className="text-red-500"
        />
      </div>
    </aside>
  );
}
