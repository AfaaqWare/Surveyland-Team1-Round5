import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { timeAgo } from "@/shared/utils/TimeAgo";
import { Survey } from "../../../surveys/api/survey.api";

interface SurveyTitleProps {
  survey: Survey;
}
export default function SurveyTitle({ survey }: SurveyTitleProps) {
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <Title
        center={false}
        variant="dark"
        size="xs"
        className="truncate font-semibold">
        {survey.title}
      </Title>
      <Text
        size="xs"
        variant="secondary"
        center={false}
        className="font-medium">
        {timeAgo(survey.updatedAt)}
      </Text>
    </div>
  );
}
