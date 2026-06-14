
import ApiClient from "@/services/ApiClient";

export interface UpdateSurveyPayload {
  title: string;
  description: string;
  deadline: Date;
  status: string;
}
export function updateSurvey(id: string, data: UpdateSurveyPayload) {
  return ApiClient.put<UpdateSurveyPayload>(`/surveys/${id}`, data);
}


