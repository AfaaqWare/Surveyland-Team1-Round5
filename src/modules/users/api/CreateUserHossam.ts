import ApiClient from "@/services/ApiClient";

interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
}

interface CreateUSerResponse {
  accessToken: string;
  user: {
    name: string;
    email: string;
    password: string;
  };
}

export default function CreateUserHossam(
  payload: CreateUserPayload,
): Promise<CreateUSerResponse> {
  return ApiClient.post<CreateUSerResponse>(`/users`, payload);
}
