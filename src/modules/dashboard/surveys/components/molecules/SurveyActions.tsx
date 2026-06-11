import { MoreHorizontal } from "lucide-react";
import Button from "@/shared/components/atoms/Button";
import Icon from "@/shared/components/atoms/Icon";

interface Props {
  onSend: () => void;
  onMore: () => void;
}

export default function SurveyActions({ onSend, onMore }: Props) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <Button
        variant="outline1"
        size="sm"
        center={false}
        onClick={onSend}
        className="ds-border-sm">
        Send Survey
      </Button>

      <button
        onClick={onMore}
        aria-label="More options"
        className="p-2 ds-rounded-md ds-bg-alt transition-colors duration-150">
        <Icon IconComponent={MoreHorizontal} size={18} color="disabled" />
      </button>
    </div>
  );
}
