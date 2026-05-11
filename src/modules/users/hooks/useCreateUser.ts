"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { CreateUser } from "../api/createUser";
import { TokenService } from "@/services/tokenService";
import { useQueryClient } from "@tanstack/react-query";


export function useCreateUser() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: CreateUser,
    options: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        TokenService.setToken(data.accessToken);
      },
    },
  });
}
