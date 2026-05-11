"use client";

import InputForm from "@/shared/components/atoms/Input";
import { useCreateUserHossam } from "../hooks/useCreateUserHossam";
import Button from "@/shared/components/atoms/Button";
import { useState } from "react";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

export default function CreateUserFormHossam() {
  const { mutate, isPending } = useCreateUserHossam();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        successAlert("تم انشاء متسخدم بنجاح ");
      },
      onError: () => {
        errorAlert("حصل خطا حاول مره اخري");
      },
    });
  }

  return (
    <div className="w-[50%] ds-bg mx-auto p-10 rounded-2xl">
      <form action="" onSubmit={handleSubmit}>
        <InputForm
          name="name"
          placeholder="Enter name"
          onChange={handleChange}
        />
        <InputForm
          name="email"
          placeholder="Enter yr Email"
          onChange={handleChange}
        />
        <InputForm
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
        />
        <Button type="submit" size="md">
          {isPending ? "loading" : "create User"}
        </Button>
      </form>
    </div>
  );
}
