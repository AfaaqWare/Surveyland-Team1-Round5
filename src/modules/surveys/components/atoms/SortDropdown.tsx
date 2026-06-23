import Icon from "@/shared/components/atoms/Icon";
import { ChevronDown } from "lucide-react";

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}
export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative flex items-center gap-2 px-3 py-2 border ds-border-gray ds-bg rounded-xl cursor-pointer">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer">
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
      <span className="ds-text-primary text-sm">
        {value === "newest" ? "Newest First" : "Oldest First"}
      </span>
      <Icon IconComponent={ChevronDown} size={24} color="secondary" />
    </div>
  );
}
