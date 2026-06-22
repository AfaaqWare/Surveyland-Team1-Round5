"use client";

import { useState } from "react";
import { useSurveys } from "../../hooks/useSurvey";
import { Survey } from "../../api/survey.api";
import SurveyCard from "./SurveyCard";
import Link from "next/link";
import Images from "@/shared/components/atoms/Images";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { noSurvey } from "@/assets/images/images";
function SurveyCardSkeleton() {
  return (
    <div
      className="flex items-center gap-4 px-5 py-4 ds-rounded-lg border border-[var(--color-text-secondary)]/20 ds-bg animate-pulse"
      style={{ boxShadow: "var(--shadow-sm)" }}
    >
      <div className="w-5 h-5 ds-rounded-sm ds-bg-form" />
      <div className="w-20 h-6 rounded-full ds-bg-form" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-48 ds-rounded-sm ds-bg-form" />
        <div className="h-3 w-32 ds-rounded-sm ds-bg-form" />
      </div>
      <div className="w-28 h-8 ds-rounded-md ds-bg-form" />
      <div className="w-8 h-8 ds-rounded-md ds-bg-form" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-5">
      <Images
        src={noSurvey}
        alt="No surveys yet"
        className=" h-auto"
        width={600}
        height={600}
        priority={true}
        center={true}
      />
      <div className="text-center space-y-1">
        <Text className="ds-text-sm ds-text-secondary">
          No surveys have been created. To create surveys, click Create Survey
        </Text>
      </div>
      <Button size="md">Create Survey</Button>
    </div>
  );
}

export default function SurveyList() {
  const { surveys, isLoading, isError } = useSurveys();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleSend(survey: Survey) {
    console.log("Send survey:", survey.id);
  }

  function handleMore(survey: Survey) {
    console.log("More options for:", survey.id);
  }

  if (isLoading) {
    return (
      <div className="space-y-3">
        <SurveyCardSkeleton />
        <SurveyCardSkeleton />
        <SurveyCardSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center py-10 ds-text-sm ds-text-secondary">
        Something went wrong. Please try again.
      </p>
    );
  }

  if (surveys.length === 0) return <EmptyState />;

  return (
    <div className="space-y-3">
      {surveys.map((survey) => (
        <Link
          key={survey.id}
          href={`/dashboard/surveys/${survey.id}`}
          className="block"
        >
          <SurveyCard
            key={survey.id}
            survey={survey}
            selected={selected.has(survey.id)}
            onToggle={() => toggleSelect(survey.id)}
            onSend={() => handleSend(survey)}
            onMore={() => handleMore(survey)}
          />
        </Link>
      ))}
    </div>
  );
}
