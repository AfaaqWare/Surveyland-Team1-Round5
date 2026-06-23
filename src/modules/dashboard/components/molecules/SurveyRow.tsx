import DotsMenu from "@/shared/DotsMenu";
import { Survey } from "../../../surveys/api/survey.api";
import StatusBadge from "../../../surveys/components/atoms/StatusBadge";
import CountLabel from "../atoms/CountLabel";
import IconBox from "../atoms/IconBox";
import SurveyTitle from "./SurveyTitle";

interface SurveyRowProps {
  survey: Survey;
  bgClass: string;
  iconClass: string;
  icon: React.ElementType;
  totalResponses: number;
}
export default function SurveyRow({
  icon,
  bgClass,
  iconClass,
  survey,
  totalResponses,
}: SurveyRowProps) {
  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 w-[30%]">
        <IconBox icon={icon} bgClass={bgClass} iconClass={iconClass} />
        <SurveyTitle survey={survey} />
      </div>
      <div className="w-[25%] flex justify-center">
        <StatusBadge status={survey.status} />
      </div>
      <div className="w-[20%] flex justify-center">
        <CountLabel count={totalResponses} label="Responses" />
      </div>
      <div className="w-[22%] flex justify-end">
        <DotsMenu />
      </div>
    </div>
  );
}
