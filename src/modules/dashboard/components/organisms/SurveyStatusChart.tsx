"use client";

import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { STATS_OVERVIEW_COLORS } from "../../constants/dashboard.constants";
import { useTranslations } from "next-intl";
import ChartItem from "../molecules/ChartItem";
import { DashboardStats } from "../../types/dashboard.types";
import DonutChart from "../molecules/DonutChart";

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

  if (isLoading) return <Text center={true}>Loading...</Text>;
  if (isError)
    return (
      <Text center={true} className="text-red-500">
        Error loading stats
      </Text>
    );

  return (
    <>
      <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col min-h-98">
        <Title
          size="sm"
          variant="dark"
          className="font-semibold capitalize mt-2">
          {t("overviewTitle")}
        </Title>
        <div className="flex items-center justify-between flex-1 my-auto gap-6">
          <div className="relative shrink-0 w-44 h-44">
            <DonutChart segments={chartData} />
          </div>
          <div className="flex flex-col gap-4 flex-1">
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
    </>
  );
}
