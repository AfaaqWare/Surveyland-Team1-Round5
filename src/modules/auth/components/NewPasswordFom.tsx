"use client";
import NavLink from "@/shared/components/atoms/navbar/NavLink";
import useNewPassword from "../hooks/useNewPassword"
import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import Logo from "./atoms/Logo";
import Heading from "@/shared/components/molecules/Heading";
import InputForm from "@/shared/components/atoms/Input";
import { useState } from "react";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useSearchParams } from "next/navigation";
import {TbLockPassword} from "@/assets/icons/icons"
import Title from "@/shared/components/atoms/Title";

export default function NewPasswordForm() {
    const searchParams=useSearchParams();
    const email=searchParams.get("email");
    const otp=searchParams.get("otp");
    const t=useTranslations();
    const {mutate,isPending}=useNewPassword();
    const [form ,setForm]=useState(
        {
            password:"",
            confirmPassword:"",
        }
    );
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setForm({
            ...form,
            [e.target.name]:[e.target.value]
    })
    }

    const handleSubmit=(e:React.FormEvent)=>{
        e.preventDefault();
        if(form.password !== form.confirmPassword){
            errorAlert("password don't match")
        }
        mutate(
            {
                email:email || "",
                otp:otp || "",
                newPassword:form.password
            }
            
            ,{
            onSuccess:()=>{
                successAlert("تم تغيير الباسورد بنجاح")
            },
            onError:()=>{
               errorAlert("تعذر تغيير الباسورد")
            }
        })

    }

  return (
    <section className=" w-full min-h-screen  ">
        <header>
            <div className="px-30 flex justify-between  py-6  sticky ds-bg items-center">
                <Logo/>            
                <div className="flex">
                    <Button tag="link" href="/sign-in" size="md" variant="ghost">
                        {t("homePage.navbar.login")}
                    </Button>
                    <Button tag="link" href="/sign-up" size="md" variant="primary">
                        {t("homePage.navbar.signup")}
                    </Button>
                </div>

            </div>
        </header>
        
    <div className="flex-1 flex min-h-[calc(100vh-88px)] mx-auto justify-center items-center w-[30%]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-y-6">
            {/* <Heading
               title={t("auth.new-password.title")}
               subtitle={t("auth.new-password.subtitle")}
            /> */}
            <Title center={true} size="xxl" className="max-w-full">{t("auth.new-password.title")}</Title>
            <Text center={true} size="lg" className="mx-2">{t("auth.new-password.subtitle")}</Text>
            <div className="relative">
                <TbLockPassword className="absolute z-10 mt-4 ml-4 text-xl ds-text-disabled" />
                <InputForm type="password" name="password" placeholder={t("auth.new-password.password")} onChange={handleChange} className="border-none ds-bg-form py-7 px-12"/>
            </div>
            
            <div className="relative">
                <TbLockPassword className="absolute z-10 mt-4 ml-4 text-xl ds-text-disabled" />
                <InputForm type="password" name="confirmPassword" placeholder={t("auth.new-password.confirmPassword")} onChange={handleChange} className="border-none ds-bg-form py-7 px-12"/>
            </div>
            
            <Text variant="disabled" size="sm">{t("auth.new-password.text")}</Text>
            <Button type="submit" className="w-full">
                {isPending ? t("auth.new-password.btnLoading") : t("auth.new-password.btnReset")}
            </Button>
        </form>
    </div>

    </section>
  )
}
