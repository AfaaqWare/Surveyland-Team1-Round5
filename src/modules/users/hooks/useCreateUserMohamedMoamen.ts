"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { CreateUser } from "../api/createUser";
import { TokenService } from "@/services/tokenService";

export function useCreateUserMohamedMoamen() {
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
