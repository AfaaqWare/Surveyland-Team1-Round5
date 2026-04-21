import { deleteUser } from "../api/deleteUserApi";
import { useApiMutation } from "@/shared/hooks/useApiMutation";

export function useDeleteUser() {
  return useApiMutation(deleteUser, {
    retry: 0,
  });
}
