import ApiClient from "@/services/ApiClient";

export interface getProfilePayload {
  name: string;
  password: string;
  image: string;
}
export interface ProfileData {
  id: string;
  email: string;
  name: string;
  role: string;
  provider: string;
  image: string;
}

export interface GetProfileResponse {
  success: boolean;
  message: string;
  data: ProfileData;
}

export function getProfile(payload: getProfilePayload): Promise<ProfileData> {
  return ApiClient.get<ProfileData>(`/auth/profile`, payload);
}
