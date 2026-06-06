import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { createPublishLink } from "../api/createPublishLink";

export function useCreatePublishLink() {
  return useApiMutation({
    mutationFn: createPublishLink,
  });
}
