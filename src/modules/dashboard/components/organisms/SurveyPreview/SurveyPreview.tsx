"use client";
import SurveyOverview from "./SurveyOverview";
import HeaderDashboard from "@/modules/dashboard/components/molecules/HeaderDashboard";
import { useSurveyDetails } from "@/modules/dashboard/hooks/useSurveyDetils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import QuestionCard from "./QuestionCard";
import Button from "@/shared/components/atoms/Button";
import { Clock9, Calendar, ClipboardList } from "@/assets/icons/icons";
import Icon from "@/shared/components/atoms/Icon";
interface Props {
  surveyId: string;
}
export default function SurveyPreview({ surveyId }: Props) {
  const { survey, isLoading, isError } = useSurveyDetails(surveyId);
  if (isError) {
    return <div>Loading...</div>;
  }
  if (isLoading) {
    return <div>Error Loading Survey</div>;
  }
  const questions = survey?.questions ?? [];

  const totalQuestions = questions.length;

  const mcqQuestions = questions.filter((q) => q.type === "mcq").length;

  const textAreaQuestions = questions.filter(
    (q) => q.type === "textarea",
  ).length;

  const lastUpdated = survey?.updatedAt ?? "";
  return (
    <>
      <HeaderDashboard
        title="Preview Survey"
        text="This is how your survey will look for respondents."
        isBtn={true}
        selectedSurveyId={survey?.id}
      />

      <div className="flex gap-6  ">
        {/* Questions */}
        <div className="flex-1 space-y-0 ds-bg p-5 rounded-lg relative z-10  ">
          <div className="absolute top-0 left-0 h-3 w-full -translate-y-1/2 rounded-full bg-cyan-500" />
          <div className="relative z-10 flex h-17 w-17 left-[45%] top-[-3%] items-center justify-center rounded-full bg-cyan-100">
            <div className="">
              <Icon IconComponent={ClipboardList} size={35} color="alt" />
            </div>
          </div>
          <div>
            <Title center={true} className="mb-4">
              {survey?.title}
            </Title>
            <Text center={true} className="mb-3">
              {survey?.description}
            </Text>
            <div className="flex gap-2">
              <Button size="sm" variant="outline2">
                <Icon
                  IconComponent={Calendar}
                  className="mx-2 "
                  color="disabled"
                />{" "}
                deadline: {survey?.deadline}
              </Button>
              <Button size="sm" variant="outline2">
                <Icon
                  IconComponent={Clock9}
                  className="mx-2 "
                  color="disabled"
                />{" "}
                Time : {survey?.createdAt}
              </Button>
            </div>
          </div>
          {questions.map((question, index) => (
            <QuestionCard
              key={question.qid}
              index={index + 1}
              question={question.questionText}
              type={question.type}
              options={question.choices}
            />
          ))}
        </div>

        <SurveyOverview
          totalQuestions={totalQuestions ?? 0}
          mcqQuestions={mcqQuestions ?? 0}
          textAreaQuestions={textAreaQuestions ?? 0}
          LastUpdated={lastUpdated}
          requiredQuestions={3}
        />
      </div>
    </>
  );
}
