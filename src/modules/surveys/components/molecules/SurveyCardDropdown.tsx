"use client";

import { useState, useRef, useEffect } from "react";
import { Eye, Pencil, Send, Link, Trash2 } from "lucide-react";
import DotsMenu from "@/shared/DotsMenu";
import { useTranslations } from "next-intl";

interface Props {
  onPreview: () => void;
  onEdit: () => void;
  onPublish: () => void;
  onCopyLink: () => void;
  onDelete: () => void;
}

export default function SurveyCardDropdown({
  onPreview,
  onEdit,
  onPublish,
  onCopyLink,
  onDelete,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const t=useTranslations("surveys.header");

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const items = [
    { label: t("preview"), icon: Eye, action: onPreview, danger: false },
    { label: t("edit"), icon: Pencil, action: onEdit, danger: false },
    { label: t("publish"), icon: Send, action: onPublish, danger: false },
    { label: t("copyLink"), icon: Link, action: onCopyLink, danger: false },
    { label: t("delete"), icon: Trash2, action: onDelete, danger: true },
  ];

  return (
    <div ref={ref} className="relative">
      <div className="rounded-full ds-bg flex items-center justify-center shadow-sm">
        <DotsMenu onClick={() => setOpen((p) => !p)} />
      </div>
      {open && (
        <div className="absolute top-10 right-0 z-50 ds-bg rounded-2xl shadow-lg py-2 min-w-32">
          {items.map(({ label, icon: Icon, action, danger }) => (
            <button
              key={label}
              onClick={() => {
                action();
                setOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 hover:ds-bg-alt transition-colors cursor-pointer group ${
                danger ? "text-red-500" : ""
              }`}>
              <Icon
                size={16}
                className={
                  danger
                    ? "text-red-500"
                    : "ds-text-secondary group-hover:ds-text-primary transition-colors"
                }
              />
              <span
                className={`text-sm transition-colors ${danger ? "text-red-500" : "ds-text-secondary group-hover:ds-text-primary"}`}>
                {label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
