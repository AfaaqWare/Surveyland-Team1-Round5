import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getSurveyById } from "../api/getSurveyById";

export function useGetSurveyById(id: string) {
  return useApiQuery({
    queryKey: ["survey", id],
    queryFn: () => getSurveyById(id),
  });
}
