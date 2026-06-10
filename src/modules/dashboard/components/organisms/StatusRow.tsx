"use client";

import Text from "@/shared/components/atoms/Text";
import { STAT_CARDS } from "../../constants/dashboard.constants";
import StatusCard from "../molecules/StatusCard";
import { useTranslations } from "next-intl";
import { DashboardStats } from "../../types/dashboard.types";
import { useMemo } from "react";

interface StatsRowProps {
  dashboardStats: DashboardStats;
  isLoading: boolean;
  isError: boolean;
}

export default function StatsRow({
  dashboardStats,
  isLoading,
  isError,
}: StatsRowProps) {
  const t = useTranslations();

  const cards = useMemo(
    () => [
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
    ],
    [dashboardStats, t],
  );
 
  if (isLoading) return <Text center={true}>Loading...</Text>;
  if (isError)
    return (
      <Text center={true} className="text-red-500">
        Error loading stats
      </Text>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <StatusCard
          key={card.id}
          label={card.label}
          value={card.value}
          subtitle={card.subtitle}
          icon={card.icon}
          bgClass={card.bgClass}
          iconClass={card.iconClass}
        />
      ))}
    </div>
  );
}
