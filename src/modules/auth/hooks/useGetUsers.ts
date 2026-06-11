"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getUsersApi } from "../../api/get-users-api";

export function useGetUsers() {
  return useApiQuery({
    queryKey: ["users"],
    queryFn: () => getUsersApi(),
    options: { retry: 1 },
  });
}
