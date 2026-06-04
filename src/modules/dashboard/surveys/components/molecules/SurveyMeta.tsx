import { Calendar } from "lucide-react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Icon from "@/shared/components/atoms/Icon";

interface Props {
  title: string;
  updatedAt: string;
}

export default function SurveyMeta({ title, updatedAt }: Props) {
  return (
    <div className="flex-1 min-w-0">
      <Title size="sm" variant="dark" className="p-0 font-semibold truncate">
        {title}
      </Title>

      <div className="flex items-center gap-1 mt-1">
        <Icon IconComponent={Calendar} size={12} color="disabled" />
        <Text size="xs" variant="secondary" className="p-0">
          Updated: {updatedAt}
        </Text>
      </div>
    </div>
  );
}
