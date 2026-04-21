import ApiClient from "@/services/ApiClient";

export function deleteUser(id: number): Promise<unknown> {
  return ApiClient.delete<unknown>(`/users/${id}`);
}
