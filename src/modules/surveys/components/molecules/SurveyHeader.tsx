import Images from "@/shared/components/atoms/Images";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { PublicSurveyResponse } from "../../api/publicSurvey.api";

interface Props {
  survey: PublicSurveyResponse;
}

export default function SurveyHeader({ survey }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <Images
        src={survey.cover}
        alt={survey.title}
        width={1200}
        height={500}
        className="w-full h-72 object-cover"
      />

      <div className="p-8">
        <Title size="lg">{survey.title}</Title>

        <Text className="mt-4">{survey.description}</Text>

        <div className="mt-6">
          <Text size="sm">
            Deadline :{new Date(survey.deadline).toLocaleDateString()}
          </Text>
        </div>
      </div>
    </div>
  );
}
