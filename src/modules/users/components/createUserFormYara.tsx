"use client";
import InputForm from "@/shared/components/atoms/Input";
import useCreateUserYara from "../hooks/useCreateUserYara"
import { useState } from "react";
import Button from "@/shared/components/atoms/Button";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

export default function CreateUserFormYara() {
    const {isPending,mutate}=useCreateUserYara();
    const [form,setForm]=useState({
  name:"",
  email:"",
  password:""
    
});
    const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
   
    const handleSubmit=(e: React.FormEvent)=>{
        e.preventDefault();
        mutate(form,{
            onSuccess:()=>{
                successAlert("تم انشاء مستخدم جديد")
            },
                onError:()=>{
                    errorAlert("حدث خطأ حاول مرة أخري")         
                 }
                });
};
  return (
    <div>
        <form onSubmit={handleSubmit} className="w-[50%] mx-auto bg-alt">
        <InputForm name="name" placeholder="enter your name" onChange={handleChange}/>
        <InputForm name="email" placeholder="enter your email" onChange={handleChange}/>
        <InputForm name="password" placeholder="enter your password" onChange={handleChange}/>
        <Button type="submit" size="lg">{ isPending ? "loading" : "createUser" }</Button>
        </form>
    </div>
  )
}
