"use client";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Skeleton from "@/shared/components/atoms/Skeleton";
import ListRowSkeleton from "@/modules/dashboard/components/molecules/ListRowSkeleton";
import { useTranslations } from "next-intl";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllResponses } from "@/modules/dashboard/api/getResponses";
import { getAllSurveys } from "@/modules/surveys/api/survey.api";
import AdminResponseRow from "../molecules/AdminResponseRow";

export default function AdminRecentResponsesList() {
  const t = useTranslations("dashboard.recentSurveys");

  const { data: responsesData, isLoading: responsesLoading } = useApiQuery({
    queryKey: ["dashboard-responses"],
    queryFn: getAllResponses,
  });

  const { data: surveysData, isLoading: surveysLoading } = useApiQuery({
    queryKey: ["surveys"],
    queryFn: getAllSurveys,
  });

  const isLoading = responsesLoading || surveysLoading;

  if (isLoading)
    return (
      <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
        <div className="flex flex-col">
          {Array.from({ length: 4 }).map((_, i) => (
            <ListRowSkeleton key={i} rightSlot="timestamp" />
          ))}
        </div>
      </div>
    );

  const recent = responsesData?.data.slice(0, 4) ?? [];

const getSurveyTitle = (surveyId: string) => {
  return (
    surveysData?.data.find((s) => s.id === surveyId)?.title ?? "Deleted Survey"
  );
};


  return (
    <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
      <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
        <Title
          size="sm"
          variant="dark"
          center={false}
          className="font-semibold capitalize">
          {t("title")}
        </Title>
        <Button
          variant="blue"
          size="sm"
          center={false}
          tag="link"
          href="/admin/dashboard/responses">
          {t("viewAll")}
        </Button>
      </div>
      <div className="flex flex-col">
        {recent.length === 0 ? (
          <Text size="sm" variant="secondary" center={true} className="py-8">
            No responses yet
          </Text>
        ) : (
          recent.map((response) => (
            <AdminResponseRow
              key={response.id}
              response={response}
              surveyTitle={getSurveyTitle(response.surveyId)}
            />
          ))
        )}
      </div>
    </div>
  );
}
