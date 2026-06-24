"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { GetAllQuestions } from "../api/GetAllQuestions";

interface Prop {
  surveyId: string;
}
export function useGetAllQuestions({ surveyId }: Prop) {
  return useApiQuery({
    queryKey: ["questions"],
    queryFn: () => GetAllQuestions({ surveyId }),
    options: { retry: 1 },
  });
}
