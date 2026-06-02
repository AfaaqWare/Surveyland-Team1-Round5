import ApiClient from "@/services/ApiClient";

export interface Survey {
  id: string;
  title: string;
  status: "open" | "draft" | "published" | "closed";
  updatedAt: string;
}

export interface GetAllSurveysResponse {
  data: Survey[];
  total: number;
  page: number;
  pageSize: number;
}

export function getAllSurveys(): Promise<GetAllSurveysResponse> {
  return ApiClient.get<GetAllSurveysResponse>("/survey?page=1&pageSize=200");
}
