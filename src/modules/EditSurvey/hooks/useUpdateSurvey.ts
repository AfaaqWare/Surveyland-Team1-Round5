import { updateSurvey } from "../api/updatesurvey";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";


export function useUpdateSurvey() {
    return useMutation({
        mutationFn: (data: { id: string; data: any }) => updateSurvey(data.id, data.data),
        onSuccess: () => {
            toast.success("Survey updated successfully");
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });
}