import ApiClient from "@/services/ApiClient";

export interface SurveyData {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: string;
}

export function getSurveyById(id: string): Promise<SurveyData> {
  return ApiClient.get<SurveyData>(`/surveys/${id}`);
}
