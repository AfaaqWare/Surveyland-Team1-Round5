import ApiClient from "@/services/ApiClient";

interface getUsersResponse {
  email: string;
  name: string;
  password: string;
  id: string;
}

export function getUsersApiHossam(): Promise<getUsersResponse[]> {
  return ApiClient.get<getUsersResponse[]>(`/users`);
}
