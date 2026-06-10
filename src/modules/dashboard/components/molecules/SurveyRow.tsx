import DotsMenu from "@/shared/DotsMenu";
import { Survey } from "../../surveys/api/survey.api";
import StatusBadge from "../../surveys/components/atoms/StatusBadge";
import CountLabel from "../atoms/CountLabel";
import IconBox from "../atoms/IconBox";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { timeAgo } from "@/shared/utils/TimeAgo";

interface SurveyRowProps {
  survey: Survey;
  bgClass: string;
  iconClass: string;
  icon: React.ElementType;
  count: number;
  label: string;
}
export default function SurveyRow({
  icon,
  bgClass,
  iconClass,
  survey,
  count,
  label,
}: SurveyRowProps) {
  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 w-[35%]">
        <IconBox icon={icon} bgClass={bgClass} iconClass={iconClass} />
        <div className="flex flex-col gap-0.5 min-w-0">
          <Title center={false} variant="dark" size="xs" className="truncate">
            {survey.title}
          </Title>
          <Text size="xs" variant="secondary" center={false}>
            {timeAgo(survey.updatedAt)}
          </Text>
        </div>
      </div>
      <div className="w-[25%] flex justify-center">
        <StatusBadge status={survey.status} />
      </div>
      <div className="w-[20%] flex justify-center">
        <CountLabel count={count} label={label} />
      </div>
      <div className="w-[20%] flex justify-end">
        <DotsMenu />
      </div>
    </div>
  );
}