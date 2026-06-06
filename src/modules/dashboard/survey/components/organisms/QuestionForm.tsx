"use client";
import Text from "@/shared/components/atoms/Text";
import { useAddFirstQuestion } from "../../hooks/useAddFirstQuestion";
import { useDeleteQuestion } from "../../hooks/useDeleteQuestion";
import Button from "@/shared/components/atoms/Button";
import { AddLogoImage, arrowdown, PlusIcon } from "@/assets/images/images";
import Image from "next/image";
import Input from "@/shared/components/atoms/Input";
import { useState } from "react";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import FirstQuestionHeader from "../molecules/FirstQuestionHeader";
import AddCommentQuestion from "../molecules/AddCommentQuestion";

interface Prop {
  surveyId: string;
}
export default function QuestionForm({ surveyId }: Prop) {
  return (
    <div className="flex flex-col gap-15 p-4">
      <FirstQuestionHeader title="dashboard.CommentBoxFirstQuestion.AddQuestion" />

      <AddCommentQuestion surveyId={surveyId} />
    </div>
  );
}
