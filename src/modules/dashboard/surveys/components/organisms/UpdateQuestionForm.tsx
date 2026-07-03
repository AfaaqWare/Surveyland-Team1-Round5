"use client";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import Title from "@/shared/components/atoms/Title";
import { useState } from "react";
import useUpdateQuestion from "../../hooks/useUpdateQuestion";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

interface props{
    surveyId:string
    ,qid:string
}
export default function UpdateQuestionForm({surveyId
    ,qid}:props) {
    const{mutate,isPending}=useUpdateQuestion();
    const [form,setForm]=useState({
        questionText:"what is your favourite language",
        type: "mcq",
        choices:["java","go","python"],
        isRequired:false,

    }) 
    const handleSubmit=(    e: React.FormEvent<HTMLFormElement>
)=>{
    e.preventDefault();
    mutate({
     surveyId
    ,qid
    ,payload:form
        
    },{
        onSuccess:()=>{
        successAlert("Question updated successfully");

        },
        
            onError:()=>{
                          errorAlert("Something went wrong");

            }
        

    })
    }
  return (
    <form onSubmit={handleSubmit} className="w-[40%] ds-bg px-6 py-4 mt-6 rounded-2xl">
        <Title size="md">Edit Question</Title>
        <Button variant="primary" center={false} size="md" className="mt-3">Edit Question #1</Button>
        <Title size="md" variant="secondary" className="mt-3" >Question Type</Title>
        {/* select */}
        <select className="w-full p-2 rounded-md mt-3 ds-border-gray"
        name="type"
        value={form.type}
        onChange={(e)=>setForm({
           ...form,
           type: e.target.value
        })}
        >
            <option value="mcq">Multiple Choice (MCQ)</option>
            <option value="text">Text Question</option>
        </select>

        {/* textarea */}
        <Title size="md" variant="secondary" className="mt-3">Question Text</Title>
        <textarea className="w-full p-4 rounded-md ds-border-gray" name="questionText" value={form.questionText} 
        onChange={(e)=>setForm({
            ...form,
            questionText:e.target.value
        })}
          placeholder="What's your favourite language?"

        ></textarea>

        {/* choices */}
        <Title size="md">Choices</Title>
        {form.choices.map((choice,index)=>(
            <InputForm className="ds-text-secondary mb-2 ds-border-gray"
            value={choice}
                key={index}


            onChange={(e)=>{
              const  updateChoices=[...form.choices]
            updateChoices[index]=e.target.value

            setForm({
                ...form,
                choices:updateChoices
            })
            }}
            />

        ))}
        <Title size="md" className="ds-text-alt font-bold">Add Choice</Title>

        {/* checkbox */}
      <div>
  <label className="flex items-center justify-end " >
    <InputForm
      center={false}
      type="checkbox"
      name="isRequired"
      checked={form.isRequired}
      onChange={(e) =>
        setForm({
          ...form,
          isRequired: e.target.checked,
        })
      }
    />
    Required
  </label>
</div>
        <Button type="submit" variant="primary">Update Question</Button>
        

        
        
        
    </form>
  )
}
