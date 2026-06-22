import Icon from "@/shared/components/atoms/Icon";
import { ChevronDown } from "lucide-react";

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}
export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 border ds-border-gray ds-bg rounded-xl">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="outline-none bg-transparent ds-text-primary text-sm">
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
      <Icon IconComponent={ChevronDown} size={24} color="secondary" />
    </div>
  );
}
