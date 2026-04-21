import ApiClient from "@/services/ApiClient";

export interface getUserResponse {
  email: string;
  password: string;
  name: string;
  id: number;
}

export function getUser(id: number):Promise<getUserResponse> {
  return ApiClient.get<getUserResponse>(`/users/${id}`);
}
