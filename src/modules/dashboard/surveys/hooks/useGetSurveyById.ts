"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { GetSurveyById } from "../api/GetSurveyById";

interface Prop {
  surveyId: string;
}
export function useGetSurveyById({ surveyId }: Prop) {
  return useApiQuery({
    queryKey: ["surveys", "questions"],
    queryFn: () => GetSurveyById({ surveyId }),
    options: {
      retry: 1,
    },
  });
}
