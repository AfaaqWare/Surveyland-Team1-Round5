import SurveyQuestionsHeader from "@/modules/dashboard/surveys/components/molecules/SurveyQuestionsHeader";
import UpdateQuestionForm from "@/modules/dashboard/surveys/components/organisms/UpdateQuestionForm";
import QuestionForm from "@/modules/surveys/components/organisms/QuestionForm";

interface PageProps {
  params: {
    surveyId: string;
    qid: string;
  };
}

export default async function Page({ params }: PageProps) {
  const { surveyId, qid } = await params;

  return (
    <div className="flex flex-col gap-4 p-5">
      <SurveyQuestionsHeader surveyId={surveyId} />
      <div className="flex gap-8">
        <QuestionForm />
        <UpdateQuestionForm surveyId={surveyId} qid={qid} />
      </div>
    </div>
  );
}
