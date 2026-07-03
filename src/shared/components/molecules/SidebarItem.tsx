// components/molecules/SidebarItem.tsx
"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  label: string;
  href: string;
  icon: ReactNode;
  collapsed?: boolean;
  className?: string;
};

export default function SidebarItem({
  label,
  href,
  icon,
  collapsed,
  className,
}: Props) {
  const pathname = usePathname();
  const active = pathname === href;
  const classes =
    "flex items-center gap-3 px-3 py-2 mb-3 rounded-lg transition  ";
  return (
    <Link
      href={href}
      className={cn(
        classes,
        active
          ? "ds-bg-primary-300 ds-text-alt"
          : "ds-text-primary hover:bg-[var(--color-primary)]",
      )}
    >
      <span className="text-xl">{icon}</span>

      {!collapsed && (
        <span className={cn("text-sm font-medium", className)}>{label}</span>
      )}
    </Link>
  );
}
