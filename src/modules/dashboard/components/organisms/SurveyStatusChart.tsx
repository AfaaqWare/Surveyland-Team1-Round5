"use client";

import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { STATS_OVERVIEW_COLORS } from "../../constants/dashboard.constants";
import { useTranslations } from "next-intl";
import ChartItem from "../molecules/ChartItem";
import { DashboardStats } from "../../types/dashboard.types";

interface SurvetStatusChartProps {
  dashboardStats: DashboardStats;
  isLoading: boolean;
  isError: boolean;
}

export default function SurveyStatusChart({
  dashboardStats,
  isLoading,
  isError,
}: SurvetStatusChartProps) {
  const t = useTranslations("dashboard.stats");

  const total = dashboardStats.totalSurveys || 1;
  const published = Math.round((dashboardStats.publishedSurveys / total) * 100);
  const draft = Math.round((dashboardStats.draftSurveys / total) * 100);
  const closed = 100 - published - draft;

  const chartData = [
    {
      label: t("published"),
      value: published,
      color: STATS_OVERVIEW_COLORS.published,
    },
    {
      label: t("draft"),
      value: draft,
      color: STATS_OVERVIEW_COLORS.draft,
    },
    {
      label: t("closed"),
      value: closed,
      color: STATS_OVERVIEW_COLORS.closed,
    },
  ];

  const gradient = `conic-gradient(
    ${STATS_OVERVIEW_COLORS.published} 0% ${published}%,
    ${STATS_OVERVIEW_COLORS.draft} ${published}% ${published + draft}%,
    ${STATS_OVERVIEW_COLORS.closed} ${published + draft}% 100%
  )`;

  if (isLoading) return <Text center={true}>Loading...</Text>;
  if (isError)
    return (
      <Text center={true} className="text-red-500">
        Error loading stats
      </Text>
    );

  return (
    <div className="ds-bg rounded-2xl ds-shadow-sm p-8 flex flex-col gap-4 w-93">
      <Title size="sm" variant="dark" className="font-semibold capitalize mb-2">
        {t("overviewTitle")}
      </Title>

      <div className="flex items-center gap-8">
        {/* Donut */}
        <div className="relative shrink-0 w-32 h-32">
          <div
            className="w-32 h-32 rounded-full"
            style={{ background: gradient }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full ds-bg" />
          </div>
        </div>

        <div className="flex flex-col gap-3 flex-1 ">
          {chartData.map((item) => (
            <ChartItem
              key={item.label}
              label={item.label}
              value={item.value}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
