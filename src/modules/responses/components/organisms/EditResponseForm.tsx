"use client";

import { useTranslations } from "next-intl";
import { useGetResponseById } from "../../hooks/useGetResponseById";
import { useSurveys } from "@/modules/surveys/hooks/useSurvey";
import ResponseInformation from "../../components/molecules/ResponseInformation";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useEffect, useState } from "react";
import { useGetSurveyById } from "@/modules/dashboard/surveys/hooks/useGetSurveyById";
import SurveyAnswers from "../molecules/SurveyAnswers";
// import ResponseFormActions from "../molecules/ResponseFormActions";
// import { useRouter } from "next/navigation";
// import { successAlert, errorAlert } from "@/shared/utils/sweetAlert";
// import { useUpdateResponse } from "@/modules/dashboard/responses/hooks/useUpdateResponse";
import Button from "@/shared/components/atoms/Button";
import Link from "next/link";
import Icon from "@/shared/components/atoms/Icon";
import { Pencil } from "@/assets/icons/icons";
import { AuthService } from "@/services/authService";

interface Props {
  responseId: string;
}

export default function EditResponseForm({ responseId }: Props) {
  const t = useTranslations("updateResponse");
  const { data, isLoading: responseLoading } = useGetResponseById(responseId);
  const response = data?.data;
  // const router = useRouter();

  const { surveys, isLoading: surveysLoading } = useSurveys();
  const { data: surveyData, isLoading: surveyLoading } = useGetSurveyById({
    surveyId: response?.surveyId ?? "",
  });
  // const { mutate: updateResponse } = useUpdateResponse();

  const respondentName = response?.respondentName ?? "";

  const surveyTitle =
    surveys.find((s) => s.id === response?.surveyId)?.title ?? "";
  const questions = surveyData?.questions ?? [];

  const answers = response?.answers ?? {};
  const [isLg, setIsLg] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsLg(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // const handleSave = () => {
  //   if (!response) return;

  //   updateResponse(
  //     {
  //       responseId,
  //       updatedData: {
  //         surveyId: response.surveyId,
  //         respondentName,
  //         respondentEmail: response.respondentEmail,
  //         answers,
  //       },
  //     },
  //     {
  //       onSuccess: () => {
  //         successAlert(t("updateSucceeded"));
  //         router.back();
  //       },
  //       onError: () => {
  //         errorAlert(t("updateFailed"));
  //       },
  //     },
  //   );
  // };

  if (responseLoading || surveysLoading || surveyLoading)
    return <div>{t("loadingResponse")}</div>;
  if (!response) return <div>{t("responseNotFound")}</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-row justify-between items-center">
        {/* Title */}
        <div className="flex flex-col gap-1">
          <Title size="md" variant="primary">
            {t("title")}
          </Title>
          <Text size="sm" variant="secondary">
            {t("description")}
          </Text>
        </div>
        {/* Buttons */}
        <div>
          {AuthService.getRole() === "ADMIN" ? (
            <Link
              href={`/admin/dashboard/responses/${responseId}/updateResponse`}
              className="block"
            >
              <Button
                size="sm"
                className="h-10 gap-2 w-full mt-3 ds-text-white"
                variant="primary"
              >
                <Icon IconComponent={Pencil} size={20} color="white" />
                {t("edit")}
              </Button>
            </Link>
          ) : (
            <></>
          )}
        </div>
      </div>

      <div className="w-full flex flex-col lg:flex-row gap-6">
        <div
          style={{
            width: isLg ? "45%" : "100%",
          }}
        >
          <ResponseInformation
            response={response}
            surveyTitle={surveyTitle}
            respondentName={respondentName}
          />
        </div>
        <div className="w-full lg:flex-1">
          <SurveyAnswers questions={questions} answers={answers} />
        </div>
      </div>

      {/* <ResponseFormActions
        onCancel={() => router.back()}
        onReset={() => {
          setRespondentName(response.respondentName);
          setAnswers(response.answers);
        }}
        onSave={handleSave}
        isPending={isPending}
      /> */}
    </div>
  );
}
