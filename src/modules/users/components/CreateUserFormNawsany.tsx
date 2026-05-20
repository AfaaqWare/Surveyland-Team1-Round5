"use client";

import { useCreateUserFormNawsany } from "../hooks/useCreateUserFormNawsany";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import { successAlert, errorAlert } from "@/shared/utils/sweetAlert";
import { useState } from "react";

export default function CreateUserFormNawsany() {
    const { mutate, isPending } = useCreateUserFormNawsany();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSumbit = (e: React.FormEvent) => {
        e.preventDefault();

        mutate(form, {
            onSuccess: () => {
                successAlert("تم انشاء مستخدم بنجاح");
            },
            onError: () => {
                errorAlert("حصل خطا حاول مرة اخري");
            },
        });
    };

    return (
        <div>
            <form
                onSubmit={handleSumbit}
                className="w-[50%] ds-bg mx-auto p-10 rounded-2xl"
            >
                <InputForm
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    onChange={handleChange}
                />

                <InputForm
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    onChange={handleChange}
                />

                <InputForm
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    onChange={handleChange}
                />

                <Button type="submit" size="md">
                    {isPending ? "loading" : "Submit"}
                </Button>
            </form>
        </div>
    );
}