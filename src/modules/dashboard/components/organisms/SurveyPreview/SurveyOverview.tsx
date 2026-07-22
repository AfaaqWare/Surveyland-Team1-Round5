import Card from "../../atoms/SurveyPreview/Card";
import Title from "@/shared/components/atoms/Title";
import OverviewItem from "../../molecules/SurveyPreview/OverviewItem";

interface Props {
  totalQuestions: number;
  LastUpdated: number | string;
  requiredQuestions: number;
  mcqQuestions: number;
  textAreaQuestions: number;
}

export default function SurveyOverview({
  totalQuestions,
  requiredQuestions,
  LastUpdated,
  mcqQuestions,
  textAreaQuestions,
}: Props) {
  return (
    <Card className="w-full lg:w-75 p-5 ds-bg">
      <Title size="sm">Survey Overview</Title>

      <div className="mt-5 space-y-5">
        <OverviewItem title="Total Questions" value={totalQuestions} />
        <OverviewItem title="Required Questions" value={requiredQuestions} />
        <OverviewItem title="Text Area" value={textAreaQuestions} />
        <OverviewItem title="MCQ" value={mcqQuestions} />
        <OverviewItem title="Last Updated" value={LastUpdated} />
      </div>
    </Card>
  );
}
