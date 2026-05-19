"use client";
import React from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa6";
import InputForm from "@/shared/components/atoms/Input";
import {
  GoPencil,
  MdOutlineEmail,
  TbLockPassword,
} from "../../../../../public/assets/icons/icons";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useSignup } from "../../hooks/useSignup";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ENV } from "@/config/env";

export default function SignupForm() {
  const { mutate, isPending } = useSignup();
  const t = useTranslations();
  const [rememberMe, setRememberMe] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    console.log(ENV.API_URL);
    console.log(form);
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        successAlert(t("auth.sign-in.success"));
        router.push("/");
      },
      onError: () => {
        errorAlert(t("auth.sign-in.error"));
      },
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 ds-bg-alt h-full">
      {/* Text blue block */}
      <div className="ds-bg-primary md:col-span-2 flex flex-col justify-center items-center gap-16">
        <div className="w-[60%] flex flex-col justify-center items-center gap-6">
          <Title
            size="xl"
            variant="basic"
            center={true}
            className="p-0 normal-case font-regular"
          >
            {t("auth.sign-up.title")}
          </Title>
          <Text
            size="lg"
            variant="basic"
            center={true}
            className="p-0 normal-case font-regular"
          >
            {t("auth.sign-up.text")}
          </Text>
          <Button
            variant="outline1"
            tag="link"
            href="/sign-in"
            size="md"
            isRounded={true}
            className="ds-bg w-50 h-10"
          >
            {t("auth.sign-up.signinbutton")}
          </Button>
        </div>
      </div>

      {/* form block */}
      <div className="md:col-span-3 flex flex-col justify-center items-center h-full py-30">
        <div className="w-1/2 flex flex-col justify-center items-center gap-8">
          <Title
            size="xl"
            variant="alt"
            center={true}
            className="p-0 uppercase font-bold"
          >
            {t("auth.sign-up.signuptitle")}
          </Title>
          <div className="flex gap-9 p-5">
            <FcGoogle className="w-9 h-9 cursor-pointer" />
            <FaGithub className="w-9 h-9 cursor-pointer" />
          </div>
          <Text
            size="md"
            variant="secondary"
            center={true}
            className="p-0 normal-case font-regular"
          >
            {t("auth.sign-up.register")}
          </Text>

          <form
            onSubmit={handleSubmit}
            id="signupForm"
            className="w-full flex flex-col justify-center items-center gap-6"
          >
            {/* name input */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <GoPencil className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="text"
                placeholder={t("auth.sign-up.nameinput")}
                name="text"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* email input */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <MdOutlineEmail className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="text"
                placeholder={t("auth.sign-up.emailinput")}
                name="email"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* password input */}

            <div className="w-full relative">
              <span className="absolute z-2">
                <TbLockPassword className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="password"
                placeholder={t("auth.sign-up.passwordinput")}
                name="password"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* confirm password */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <TbLockPassword className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="password"
                placeholder={t("auth.sign-up.confirmpasswordinput")}
                name="password"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            <div className="flex flex-row justify-start w-full">
              <div className="flex flex-row gap-1">
                <input
                  type="checkbox"
                  id="agree"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 ds-text-disabled"
                />
                <label htmlFor="agree" className="ds-text-secondary ds-text-sm">
                  {t("auth.sign-up.agreewith")}
                </label>
              </div>

              <Text
                size="sm"
                variant="alt"
                className="p-0 normal-case font-regular"
              >
                {" "}
                {t("auth.sign-up.terms")}
              </Text>
            </div>

            {/* sumbit button */}
            <div className="w-full">
              <Button
                form="loginForm"
                type="submit"
                variant="primary"
                size="md"
                isRounded={true}
                className="w-50 h-10 ds-text-white"
              >
                {isPending
                  ? t("auth.sign-up.loading")
                  : t("auth.sign-up.signupbutton")}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
