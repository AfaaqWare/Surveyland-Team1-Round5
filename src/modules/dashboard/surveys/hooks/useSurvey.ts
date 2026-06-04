import { useQuery } from "@tanstack/react-query";
import { getAllSurveys, Survey } from "../api/survey.api";

interface UseSurveysReturn {
  surveys: Survey[];
  isLoading: boolean;
  isError: boolean;
}

export function useSurveys(): UseSurveysReturn {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["surveys"],
    queryFn: getAllSurveys,
  });

  return {
    surveys: data?.data ?? [],
    isLoading,
    isError,
  };
}
