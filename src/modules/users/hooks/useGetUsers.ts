"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getUserApi } from "../api/getUsersApi";

export function useGetUsers() {
  return useApiQuery({
    queryKey: ["users"],
    queryFn: () => getUserApi(),
    options: {
      retry: 1,
    },
  });
}
