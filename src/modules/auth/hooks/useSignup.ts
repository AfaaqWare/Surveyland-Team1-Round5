"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { Login } from "../api/login";
import { TokenService } from "@/services/tokenService";

export function useSignup() {
  return useApiMutation({
    mutationFn: Login,
    options: {
      onSuccess: (data) => {
        TokenService.setToken(data.accessToken);
      },
    },
  });
}
