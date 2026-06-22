// components/molecules/SidebarItem.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  label: string;
  href: string;
  icon: ReactNode;
  collapsed?: boolean;
};

export default function SidebarItem({ label, href, icon, collapsed }: Props) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition
        ${active ? "ds-bg-primary-300 ds-text-alt" : "ds-text-primary hover:bg-[var(--color-primary)]"}
      `}
    >
      <span className="text-xl">{icon}</span>

      {/* hide text in mobile */}
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
    </Link>
  );
}
