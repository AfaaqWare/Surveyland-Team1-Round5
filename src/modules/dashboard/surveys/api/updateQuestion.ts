import ApiClient from "@/services/ApiClient";

export interface UpdateQuestionPayload {
    questionText:string;
    type: string;
    choices: string[];
    isRequired: boolean;
}
export interface UpdateQuestionResponse{
     success: boolean,
    message: string,
    data: {
        questions: 
            {
                qid: string,
                questionText: string,
                type:string,
                choices: string[];
               isRequired: boolean;
            }[],
       
               id:string,
}
}
export  function updateQuestion(surveyId:string,qid:string,payload:UpdateQuestionPayload):Promise<UpdateQuestionResponse> {
  return ApiClient.put<UpdateQuestionResponse>(`/questions/${surveyId}/qid/${qid}`,payload)
  
}
