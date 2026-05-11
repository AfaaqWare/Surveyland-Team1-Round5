"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import createUserYara from "../api/createUserYara";
import { TokenService } from "@/services/tokenService";
import { useQueryClient } from "@tanstack/react-query";

export default function useCreateUserYara() {
   const queryClient=useQueryClient()
  return useApiMutation({
    mutationFn:createUserYara ,
     options:{
        onSuccess:(data)=>{
            queryClient.invalidateQueries({queryKey:["users"]});
            TokenService.setToken(data.accessToken)      
        }

     }
  })
}
