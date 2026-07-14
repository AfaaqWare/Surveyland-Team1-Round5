import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getPublicSurvey } from "../api/publicSurvey.api";

export const usePublicSurvey = (link: string) => {
  return useApiQuery({
    queryKey: ["publicSurvey", link],
    queryFn: () => getPublicSurvey(link),
  });
};
