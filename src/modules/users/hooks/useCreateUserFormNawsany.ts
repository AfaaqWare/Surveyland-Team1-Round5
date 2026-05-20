
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { CreateUserFormNawsany } from "../api/createUserFormNawsany";
import { TokenService } from "@/services/tokenService";
import { useQueryClient } from "@tanstack/react-query";


export function useCreateUserFormNawsany() {
    const queryClient = useQueryClient();
    return useApiMutation({
        mutationFn: CreateUserFormNawsany,
        options: {
            onSuccess: (data) => {
                queryClient.invalidateQueries({ queryKey: ["users"] });
                TokenService.setToken(data.accessToken);
                },
        }
    }

    );
}
