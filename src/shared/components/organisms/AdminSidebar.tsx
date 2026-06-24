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

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const menu = [
    {
      label: "User Magagement",
      children: [
        { icon: <Users />, label: "Dashboard", route: "/dashboard" },
        { icon: <ClockCheck />, label: "Roles & Permission", route: "/roles" },
      ],
    },
    {
      label: "Survey Management",
      children: [
        {
          icon: <ClipboardList />,
          label: "All Surveys",
          route: "/all-surveys",
        },
        {
          icon: <SquarePen />,
          label: "Draft Surveys",
          route: "/draft-surveys",
        },
        {
          icon: <Send />,
          label: "Published Surveys",
          route: "/published-surveys",
        },
        { icon: <Lock />, label: "Closed Surveys", route: "/closed-surveys" },
      ],
    },
    {
      label: "Responose Management ",
      children: [
        { icon: <ChartPie />, label: "Responses", route: "/responses" },
        { icon: <ChartLine />, label: "Analytics", route: "/analytics" },
      ],
    },
  ];

  return (
    <aside
      className={`border-r ds-bg flex flex-col justify-between  transition-all h-[calc(100vh-80px)]
        
      ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Header / Profile */}
      <div className="p-4 flex items-center justify-between border-b border-b-md">
        {!collapsed && (
          <div>
            <p className="font-semibold">username</p>
            <p className="text-xs text-gray-500">Admin</p>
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
      <nav className="p-4 space-y-1 border-b border-b-md flex flex-col gap-3">
        {menu.map((item) => (
          <div className="flex flex-col gap-2">
            <p className="ds-text-sidebar font-semibold text-xs leading-none">
              {item.label}
            </p>

            {item.children.map((child) => (
              <SidebarItem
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
            Others
          </p>
          <SidebarItem
            label="Profile"
            href="/profile"
            icon={<User />}
            collapsed={collapsed}
          />
          <SidebarItem
            label="Logout"
            href="/logout"
            icon={<LogOut />}
            collapsed={collapsed}
          />
        </div>
      </div>
    </aside>
  );
}
