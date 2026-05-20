"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import NewPassword from "../api/NewPassword";
import { useQueryClient } from "@tanstack/react-query";
import { TokenService } from "@/services/tokenService";

export default function useNewPassword() {
    const queryClient=useQueryClient();
  return useApiMutation({
    mutationFn:NewPassword,
     options:{
        onSuccess:(data)=>{
            queryClient.invalidateQueries({queryKey:["users"]})
            TokenService.setToken(data.accessToken)
        }
     }
  })
}
