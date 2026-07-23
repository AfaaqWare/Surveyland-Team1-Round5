"use client";
import useGetAllResponses from "@/modules/dashboard/hooks/useGetAllResponses";
import { useRecentSurveys } from "@/modules/dashboard/hooks/useRecentSurveys";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import { useState } from "react";
import ResponsesRow from "../molecules/ResponsesRow";

export default function ResponsesTable() {
  const t = useTranslations("dashboard.ResponsesTable");
  const { data: AllSurveysOfUser, isPending: PendingSurveys } =
    useRecentSurveys();
  const { data: AllResponses, isPending: PendingResponses } =
    useGetAllResponses();
  const AllSurveysId = AllSurveysOfUser?.data.map((survey) => survey.id) ?? [];
  const AllResponsesOfUserSurveys =
    AllResponses?.data.filter((response) =>
      AllSurveysId.includes(response.surveyId),
    ) ?? [];
  AllResponsesOfUserSurveys.reverse();
  const [currentPage, setCurrentPage] = useState(1);
  const responsesPerPage = 5;
  const startIndex = (currentPage - 1) * responsesPerPage;
  const endIndex = startIndex + responsesPerPage;
  const paginatedResponses = AllResponsesOfUserSurveys.slice(
    startIndex,
    endIndex,
  );
  const totalPages = Math.ceil(
    AllResponsesOfUserSurveys.length / responsesPerPage,
  );

  if (PendingResponses || PendingSurveys) {
    return <div>{t("loading")}</div>;
  }
  return (
    <div>
      {/* Columns Name */}
      <div className="overflow-x-auto rounded-xl border ds-bg">
        <table className="w-full min-w-250 border-separate border-spacing-y-2">
          <thead className="ds-bg-secondary">
            <tr className="text-left ds-text-secondary ds-text-sm">
              <th className="px-3 md:px-6 py-4 font-medium text-center">ID</th>
              <th className="px-3 md:px-6 py-4 font-medium text-start">
                {t("respondent")}
              </th>
              <th className="px-3 md:px-6 py-4 font-medium text-center">
                {t("email")}
              </th>
              <th className="px-3 md:px-6 py-4 font-medium text-center">
                {t("surveyId")}
              </th>
              <th className="px-3 md:px-6 py-4 font-medium text-center">
                {t("answers")}
              </th>
              <th className="px-3 md:px-6 py-4 text-center font-medium">
                {t("submittedAt")}
              </th>
              <th className="px-3 md:px-6 py-4 text-center font-medium">
                {t("actions")}
              </th>
            </tr>
          </thead>
          {/* Table Content */}
          <tbody>
            {paginatedResponses.map((response, index) => (
              <ResponsesRow
                key={response.id}
                response={response}
                index={startIndex + index + 1}
              />
            ))}
          </tbody>
        </table>
      </div>
      {/* Page Information */}
      <div className="flex justify-between items-center mt-6">
        <Text className="text-sm text-gray-500">
          {t("showing", {
            from: startIndex + 1,
            to: Math.min(endIndex, AllResponsesOfUserSurveys.length),
            total: AllResponsesOfUserSurveys.length,
          })}
        </Text>

        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="border rounded px-3 py-1"
          >
            {"<"}
          </button>

          <button className="border rounded-md px-4 py-1 ds-text-white ds-bg-primary">
            {currentPage}
          </button>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="border rounded px-3 py-1"
          >
            {">"}
          </button>
        </div>
      </div>
    </div>
  );
}
