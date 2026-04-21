import { getUser } from "../api/getUserApi";
import { useApiQuery } from "@/hooks/useApiQuery";
export default function useGetUser(id: number) {
  return useApiQuery({
    queryKey: ["user", id],
    queryFn: () => getUser(id),
    options: {
      retry: 1,
    },
  });
}
