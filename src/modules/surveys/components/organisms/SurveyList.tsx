"use client";

import { useSurveys } from "../../hooks/useSurvey";
import SurveyCardSkeleton from "../molecules/SurveyCardSkeleton";
import SurveyCard from "./SurveyCard";
import Text from "@/shared/components/atoms/Text";

export default function SurveyList() {
  const { surveys, isLoading, isError } = useSurveys();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SurveyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Text center={true} variant="secondary" size="sm" className="py-10">
        Something went wrong. Please try again.
      </Text>
    );
  }

  if (surveys.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {surveys.map((survey) => (
        <SurveyCard
          key={survey.id}
          survey={survey}
          onPreview={() => console.log("preview", survey.id)}
          onEdit={() => console.log("edit", survey.id)}
          onShare={() => console.log("share", survey.id)}
          onPublish={() => console.log("publish", survey.id)}
          onCopyLink={() => console.log("copy link", survey.id)}
          onDelete={() => console.log("delete", survey.id)}
          onDetails={() => console.log("details", survey.id)}
        />
      ))}
    </div>
  );
}
