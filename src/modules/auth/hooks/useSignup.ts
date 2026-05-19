"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { signup } from "../api/signup";
import { TokenService } from "@/services/tokenService";

export function useSignup() {
  return useApiMutation({
    mutationFn: signup,
  });
}
