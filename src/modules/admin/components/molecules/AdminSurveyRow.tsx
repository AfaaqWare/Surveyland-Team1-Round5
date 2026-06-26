import { Survey } from "@/modules/surveys/api/survey.api";
import StatusBadge from "@/modules/surveys/components/atoms/StatusBadge";
import CountLabel from "@/modules/dashboard/components/atoms/CountLabel";
import SurveyTitle from "@/modules/dashboard/components/molecules/SurveyTitle";
import Text from "@/shared/components/atoms/Text";

interface AdminSurveyRowProps {
  survey: Survey;
  bgClass: string;
  iconClass: string;
  icon: React.ElementType;
  totalResponses: number;
}

export default function AdminSurveyRow({

  survey,
  totalResponses,
}: AdminSurveyRowProps) {
  const formattedDate = new Date(survey.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 w-[30%]">
        <SurveyTitle survey={survey} />
      </div>
      <div className="w-[25%] flex justify-center">
        <StatusBadge status={survey.status} />
      </div>
      <div className="w-[20%] flex justify-center">
        <CountLabel count={totalResponses} label="Responses" />
      </div>
      <div className="w-[25%] flex justify-end mr-2">
        <Text size="xs" variant="dark" center={false}>
          {formattedDate}
        </Text>
      </div>
    </div>
  );
}
