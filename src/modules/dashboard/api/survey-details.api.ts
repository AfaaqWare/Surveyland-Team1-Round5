import ApiClient from "@/services/ApiClient";

export interface SurveyQuestion {
  id: string;
  title: string;
  type: string;
}

export interface SurveyDetailsResponse {
  questions: SurveyQuestion[];
  id: string;
  userId: string;
  title: string;
  description: string;
  deadline: string;
  cover: string;
  status: "draft" | "published" | "closed";
  link: string | null;
  createdAt: string;
  updatedAt: string;
  lastMilestone: number;
}
export function getSurveyById(id: string): Promise<SurveyDetailsResponse> {
  console.log("🔥 API CALLED WITH ID (RAW) =>", id);
  console.log("🔥 API URL =>", `/survey/${id}`);
  console.log("🔥 DECODED ID =>", decodeURIComponent(id));
  return ApiClient.get<SurveyDetailsResponse>(`/survey/${id}`);
}
