import { Calendar, Clock, HelpCircle } from "lucide-react";
import Text from "@/shared/components/atoms/Text";
import Icon from "@/shared/components/atoms/Icon";
import { timeAgo } from "@/shared/utils/TimeAgo";

interface Props {
  questionsCount: number;
  deadline: string;
  updatedAt: string;
}

export default function SurveyCardStats({
  questionsCount,
  deadline,
  updatedAt,
}: Props) {
  const formattedDeadline = new Date(deadline).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="grid grid-cols-2 gap-1 mt-1 pt-2 border-t-2 border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-1">
        <Icon IconComponent={HelpCircle} size={13} color="disabled" />
        <Text
          size="xs"
          variant="secondary"
          center={false}
          className="font-medium">
          {questionsCount} Questions
        </Text>
      </div>
      <div className="flex items-center gap-1">
        <Icon IconComponent={Clock} size={13} color="disabled" />
        <Text
          size="xs"
          variant="secondary"
          center={false}
          className="font-medium">
          {timeAgo(updatedAt)}
        </Text>
      </div>
      <div className="flex items-center gap-1">
        <Icon IconComponent={Calendar} size={13} color="disabled" />
        <Text
          size="xs"
          variant="secondary"
          center={false}
          className="font-medium">
          deadline: {formattedDeadline}
        </Text>
      </div>
    </div>
  );
}
