"use client";

import Title from "@/shared/components/atoms/Title";
import { useRecentSurveys } from "@/modules/dashboard/hooks/useRecentSurveys";
import { useTranslations } from "next-intl";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { SURVEY_STATUS_ICON_STYLES } from "@/modules/dashboard/constants/dashboard.constants";
import Skeleton from "@/shared/components/atoms/Skeleton";
import ListRowSkeleton from "@/modules/dashboard/components/molecules/ListRowSkeleton";
import AdminSurveyRow from "../molecules/AdminSurveyRow";

interface AdminRecentSurveysTableProps {
  totalResponses: number;
}

export default function AdminRecentSurveysTable({
  totalResponses,
}: AdminRecentSurveysTableProps) {
  const { data, isLoading } = useRecentSurveys();
  const t = useTranslations("dashboard.recentSurveys");

  if (isLoading)
    return (
      <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
        <div className="flex flex-col">
          {Array.from({ length: 4 }).map((_, i) => (
            <ListRowSkeleton key={i} rightSlot="badge-count-dots" />
          ))}
        </div>
      </div>
    );

  const recent = data?.data.slice(0, 4) ?? [];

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
          href="/admin/dashboard/surveys">
          {t("viewAll")}
        </Button>
      </div>
      <div className="flex flex-col">
        {recent.length === 0 ? (
          <Text size="sm" variant="secondary" center={true} className="py-8">
            No surveys yet
          </Text>
        ) : (
          recent.map((survey) => {
            const iconProps = SURVEY_STATUS_ICON_STYLES[survey.status];
            return (
              <AdminSurveyRow
                key={survey.id}
                survey={survey}
                icon={iconProps.icon}
                bgClass={iconProps.bgClass}
                iconClass={iconProps.iconClass}
                totalResponses={totalResponses}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
