import ApiClient from "@/services/ApiClient";
interface createUserPayload{
    email:string,
    id:number,
    name:string,
    password:string,
}

interface createUserResponse{
    accessToken: string,
    user: {
        email:string,
        name: string,
        id:number,
    }

}

export default function createUserYara(payload:createUserPayload):Promise<createUserResponse[]> {
  return ApiClient.post<createUserResponse[]>(`users`,payload)
}
