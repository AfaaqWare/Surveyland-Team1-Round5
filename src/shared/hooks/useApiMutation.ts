"use client";
import { useMutation, type UseMutationOptions } from "@tanstack/react-query";

export function useApiMutation<TPayload, TResponse>(
  mutationFn: (payload: TPayload) => Promise<TResponse>,
  options?: Omit<UseMutationOptions<TResponse, Error, TPayload>, "mutationFn">,
) {
  return useMutation<TResponse, Error, TPayload>({
    mutationFn,
    ...options,
  });
}
