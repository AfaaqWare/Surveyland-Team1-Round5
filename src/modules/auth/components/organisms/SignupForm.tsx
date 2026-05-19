"use client";
import React from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa6";
import InputForm from "@/shared/components/atoms/Input";
import { MdOutlineEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { FormEvent, useState } from "react";
import Link from "next/link";
// import { useLogin } from "../hooks/useLogin";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ENV } from "@/config/env";

export default function SignupForm() {
  // const { mutate, isPending } = useLogin();
  const t = useTranslations();
  const [rememberMe, setRememberMe] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 ds-bg-alt h-full">
      <div className="ds-bg-primary md:col-span-2">
        <div className="flex flex-col justify-center items-center gap-16">
          <div className="w-[60%] flex flex-col justify-center items-center gap-6">
            <Title
              size="xxl"
              variant="basic"
              center={true}
              className="p-0 normal-case font-regular"
            >
              {t("auth.sign-in.title")}
            </Title>
            <Text
              size="lg"
              variant="basic"
              center={true}
              className="p-0 normal-case font-regular"
            >
              {t("auth.sign-in.text")}
            </Text>
          </div>
          <Button
            variant="outline1"
            tag="button"
            size="md"
            isRounded={true}
            className="ds-bg w-50 h-10"
          >
            {t("auth.sign-in.signinbutton")}
          </Button>
        </div>
      </div>

      <div className="md:col-span-3">
        <form></form>
      </div>
    </div>
  );
}
