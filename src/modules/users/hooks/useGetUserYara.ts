"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery"
import getUserApiYara from "../api/getUserApiYara"
export default function useGetUserYara() {

  return  useApiQuery({
    queryKey:["users"],
     queryFn:()=> getUserApiYara(),
      options:{
        retry:1
      }
  })
}
