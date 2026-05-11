import ApiClient from "@/services/ApiClient";

interface CreateUserPayload {
    name: string;
    email: string;
    password: string;
}


interface CreateUserResponse {
    accessToken: string;
    user: {
        email: string;
        name: string;
        id: number;
    };
    email: string;
    name: string;
    id: number;
}

export function CreateUserFormNawsany(payload: CreateUserPayload): Promise<CreateUserResponse> {
    return ApiClient.post<CreateUserResponse>("/users", payload);
}