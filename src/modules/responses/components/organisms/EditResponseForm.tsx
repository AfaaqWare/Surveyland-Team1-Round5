"use client";
import { useGetResponseById } from "../../hooks/useGetResponseById";
import { useSurveys } from "@/modules/surveys/hooks/useSurvey";
import ResponseInformation from "../../components/molecules/ResponseInformation";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useState } from "react";
import { useGetSurveyById } from "@/modules/dashboard/surveys/hooks/useGetSurveyById";
import SurveyAnswers from "../molecules/SurveyAnswers";
import ResponseFormActions from "../molecules/ResponseFormActions";
import { useRouter } from "next/navigation";

interface Props {
  responseId: string;
}

export default function EditResponseForm({ responseId }: Props) {
  const { data, isLoading: responseLoading } = useGetResponseById(responseId);
  const response = data?.data;
  const router = useRouter();

  const { surveys, isLoading: surveysLoading } = useSurveys();
  const { data: surveyData, isLoading: surveyLoading } = useGetSurveyById({
    surveyId: response?.surveyId ?? "",
  });

  const [respondentName, setRespondentName] = useState(
    response?.respondentName ?? "",
  );

  const surveyTitle =
    surveys.find((s) => s.id === response?.surveyId)?.title ?? "";
  const questions = surveyData?.questions ?? [];

  const [answers, setAnswers] = useState<Record<string, string>>(
    response?.answers ?? {},
  );

  const handleAnswerChange = (qid: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  if (responseLoading || surveysLoading || surveyLoading)
    return <div>Loading...</div>;
  if (!response) return <div>Not found</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <Title size="md" variant="primary">
          Edit Survey Response
        </Title>
        <Text size="sm" variant="secondary">
          Update respondent information and answers
        </Text>
      </div>

      <div className="flex gap-6">
        <div className="w-1/3">
          <ResponseInformation
            response={response}
            surveyTitle={surveyTitle}
            respondentName={respondentName}
            onRespondentNameChange={setRespondentName}
          />
        </div>
        <div className="flex-1">
          <SurveyAnswers
            questions={questions}
            answers={answers}
            onChange={handleAnswerChange}
          />
        </div>
      </div>

      <ResponseFormActions
        onCancel={() => router.back()}
        onReset={() => {
          setRespondentName(response.respondentName);
          setAnswers(response.answers);
        }}
        onSave={() => console.log("save", { respondentName, answers })}
      />
    </div>
  );
}
