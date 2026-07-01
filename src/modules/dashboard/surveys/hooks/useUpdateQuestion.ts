"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import {updateQuestion ,UpdateQuestionPayload }from "../api/updateQuestion";
interface UpdateQuestionParams{
    surveyId:string;
    qid:string;
    payload:UpdateQuestionPayload;
}

export default function useUpdateQuestion() {
  return useApiMutation({
    mutationFn: ({
    surveyId
    ,qid
    ,payload
  }:UpdateQuestionParams)=>
          updateQuestion(surveyId, qid, payload),
  })
}
