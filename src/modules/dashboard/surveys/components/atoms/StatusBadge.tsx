import { cn } from "@/lib/cn";
import { Survey } from "../../api/survey.api";

type SurveyStatus = Survey["status"];

interface Props {
  status: SurveyStatus;
  className?: string;
}

const styles: Record<SurveyStatus, string> = {
  open: "ds-bg-primary-200 ds-text-alt",
  draft: "ds-bg-form ds-text-secondary",
  published: "ds-bg-form ds-text-secondary",
  closed: "bg-[#fff0e6] text-[#cc5500]",
};

export default function StatusBadge({ status, className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold capitalize shrink-0",
        styles[status],
        className,
      )}>
      {status}
    </span>
  );
}
