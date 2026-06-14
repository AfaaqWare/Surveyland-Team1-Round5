"use client";
import { useState, useEffect } from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import InputForm from "@/shared/components/atoms/Input";
import ButtonForm from "@/shared/components/atoms/Button";
import { SurveyData } from "../../api/getSurveyById";
import { useTranslations } from "next-intl";
import { updateSurvey } from "../../api/updatesurvey"; 

export default function Form({ survey }: { survey: SurveyData }) {
  const t = useTranslations("editSurvey");

  const [title, setTitle] = useState(survey?.title || "");
  const [description, setDescription] = useState(survey?.description || "");
  const [deadline, setDeadline] = useState(
    survey?.deadline ? new Date(survey.deadline).toISOString().split("T")[0] : ""
  );
  const [status, setStatus] = useState(survey?.status || "");


  useEffect(() => {
    if (survey) {
      setTitle(survey.title || "");
      setDescription(survey.description || "");
      if (survey.deadline) {
        setDeadline(new Date(survey.deadline).toISOString().split("T")[0]);
      }
      setStatus(survey.status || "");
    }
  }, [survey]);

  
  const cancelfunction = (e: React.MouseEvent) => {
    e.preventDefault();
    setTitle(survey?.title || "");
    setDescription(survey?.description || "");
    setDeadline(survey?.deadline ? new Date(survey.deadline).toISOString().split("T")[0] : "");
    setStatus(survey?.status || "");
  };

  
  const saveChanges = async (e: React.MouseEvent) => {
    e.preventDefault(); 
    try {
      const payload = {
        title,
        description,
        deadline: new Date(deadline), 
        status,
      };

      
      await updateSurvey(survey.id, payload);
      alert("Changes saved successfully!");
    } catch (error) {
      console.error("Failed to save changes", error);
      alert("Failed to save changes!");
    }
  };

  return (
    <form className="flex flex-col gap-4 mt-4 bg-black p-6 rounded-2xl shadow-sm">
      <div className="flex flex-col gap-2" >
        <Title size="md" variant="dark" center={false} >{t('title')} </Title>
        <Text>{t('description')} </Text>
        <InputForm className="p-4 h-12" type="text" placeholder={t('placeholder1')} value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2" >
        <Title size="md" variant="dark" center={false}>{t('description1')} </Title>
        <Text>{t('text1')} </Text>
        <InputForm
          className="p-4 h-[400px] w-full resize-none" 
          placeholder={t('placeholder1')} 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
        />
      </div>
      <div className="flex flex-col gap-2" >
        <Title size="md" variant="dark" center={false}>{t('deadline')} </Title>
        <Text>{t('text2')} </Text>
        <InputForm className="p-4" type="date" placeholder={t('placeholder2')} value={deadline} onChange={(e) => setDeadline(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2" >
        <Title size="md" variant="dark" center={false}>{t('status')} </Title>
        <Text>{t('text3')} </Text>
        <InputForm className="p-4" type="text" placeholder={t('placeholder3')} value={status} onChange={(e) => setStatus(e.target.value)} />
      </div>
      <div className="flex justify-between items-center">
        <ButtonForm variant="outline1" size="md" onClick={cancelfunction}>{t('cancel')}</ButtonForm>
        <ButtonForm variant="primary" size="md" onClick={saveChanges}>{t('saveChanges')}</ButtonForm>
      </div>
    </form>
  );
}