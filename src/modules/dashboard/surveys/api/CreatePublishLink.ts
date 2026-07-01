import ApiClient from "@/services/ApiClient";

interface SurveyProp {
  surveyId: string;
}
interface LinkResponse {
  link: string;
}
export function CreatePublishLink({
  surveyId,
}: SurveyProp): Promise<LinkResponse> {
  return ApiClient.patch<LinkResponse>(`/survey/${surveyId}/link`);
}
