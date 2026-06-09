"use client";

import Text from "@/shared/components/atoms/Text";
import { STAT_CARDS } from "../../constants/dashboard.constants";
import { useDashboardStats } from "../../hooks/useDashboardStats";
import StatusCard from "../molecules/StatusCard";
import { useTranslations } from "next-intl";

export default function StatusRow() {
  const { dashboardStats, isLoading, isError } = useDashboardStats();
  const t = useTranslations();

  const cards = [
    {
      ...STAT_CARDS.find((card) => card.id === "totalSurveys")!,
      label: t("dashboard.stats.totalSurveys"),
      subtitle: t("dashboard.stats.totalSurveysSubtitle"),
      value: dashboardStats.totalSurveys,
    },
    {
      ...STAT_CARDS.find((card) => card.id === "draftSurveys")!,
      label: t("dashboard.stats.draftSurveys"),
      subtitle: t("dashboard.stats.draftSurveysSubtitle"),
      value: dashboardStats.draftSurveys,
    },
    {
      ...STAT_CARDS.find((card) => card.id === "publishedSurveys")!,
      label: t("dashboard.stats.publishedSurveys"),
      subtitle: t("dashboard.stats.publishedSurveysSubtitle"),
      value: dashboardStats.publishedSurveys,
    },
    {
      ...STAT_CARDS.find((card) => card.id === "totalResponses")!,
      label: t("dashboard.stats.totalResponses"),
      subtitle: t("dashboard.stats.totalResponsesSubtitle"),
      value: dashboardStats.totalResponses,
    },
  ];
  return (
    <div className="flex gap-4">
      {isLoading ? (
        <Text center={true}>Loading..</Text>
      ) : isError ? (
        <Text center={true}>Error loading status</Text>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card) => (
            <StatusCard
              key={card.id}
              label={card.label}
              value={card.value}
              subtitle={card.subtitle}
              icon={card.icon}
              iconBgColor={card.iconBgColor}
              iconColor={card.iconColor}
            />
          ))}
        </div>
      )}
    </div>
  );
}