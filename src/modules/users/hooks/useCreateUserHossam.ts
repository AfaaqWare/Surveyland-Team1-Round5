"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import CreateUserHossam from "../api/CreateUserHossam";
import { TokenService } from "@/services/tokenService";
import { useQueryClient } from "@tanstack/react-query";
import { use } from "react";

export function useCreateUserHossam() {
  const queryClient = useQueryClient();

  return useApiMutation({
    mutationFn: CreateUserHossam,
    options: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
      },
    },
  });
}
