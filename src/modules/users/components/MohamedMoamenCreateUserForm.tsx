"use client";
import { useState } from "react";
import { useCreateUserMohamedMoamen } from "../hooks/useCreateUserMohamedMoamen";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

export default function MohamedMoamenCreateUserForm() {
  const { mutate, isPending } = useCreateUserMohamedMoamen();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        successAlert("تم إنشاء مستخدم بنجاح");
      },
      onError: () => {
        errorAlert("حدث خطأ حاول مرة أخري");
      },
    });
  };
  return (
    <div className="w-[40%] rounded-2xl mx-auto">
      <form onSubmit={handleSubmit}>
        <InputForm
          name="name"
          placeholder="Enter Username"
          onChange={handleChange}
        />
        <InputForm
          name="email"
          placeholder="Enter Your Email"
          onChange={handleChange}
        />
        <InputForm
          name="password"
          placeholder="Enter Your Password"
          onChange={handleChange}
        />
        <Button type="submit">{isPending ? "Loading" : "Create User"}</Button>
      </form>
    </div>
  );
}
