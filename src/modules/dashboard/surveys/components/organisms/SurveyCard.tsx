import { cn } from "@/lib/cn";
import SurveyCheckbox from "../molecules/SurveyCheckbox";
import SurveyMeta from "../molecules/SurveyMeta";
import SurveyActions from "../molecules/SurveyActions";
import { Survey } from "../../api/survey.api";

interface Props {
  survey: Survey;
  selected: boolean;
  onToggle: () => void;
  onSend: () => void;
  onMore: () => void;
}

export default function SurveyCard({
  survey,
  selected,
  onToggle,
  onSend,
  onMore,
}: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 px-5 py-6 ds-rounded-xl border ds-bg transition-colors duration-150",
        selected
          ? "ds-border-sm ds-bg-primary-200"
          : "border-[var(--color-text-secondary)]/20 hover:border-[var(--color-primary)]/40",
      )}
      style={{ boxShadow: "var(--shadow-sm)" }}>
      <SurveyCheckbox
        status={survey.status}
        checked={selected}
        onToggle={onToggle}
      />

      <SurveyMeta title={survey.title} updatedAt={survey.updatedAt} />

      <SurveyActions onSend={onSend} onMore={onMore} />
    </div>
  );
}
