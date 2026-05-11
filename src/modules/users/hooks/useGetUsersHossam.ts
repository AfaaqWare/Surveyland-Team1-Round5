"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getUsersApiHossam } from "../api/getUsersApiHossam";

export function useGetUsersHossam() {
  return useApiQuery({
    queryKey: ["usersHossam"],
    queryFn: () => getUsersApiHossam(),
    options: {
      retry: 1,
    },
  });
}
