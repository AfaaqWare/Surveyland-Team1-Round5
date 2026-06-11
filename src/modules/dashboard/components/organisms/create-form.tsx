"use client";
import React, { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import InputBlock from "@/modules/dashboard/components/molecules/input-block";
import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { upload } from "@/assets/icons/icons";
import Image from "next/image";
import { useCreateSurvey } from "@/modules/dashboard/hooks/useCreatSurvey";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

const MAX_FILE_SIZE = 1 * 1024 * 1024;

export default function CreateForm() {
  const t = useTranslations();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate, isPending } = useCreateSurvey();

  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
  });
  const [file, setFile] = useState<File | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > MAX_FILE_SIZE) {
      errorAlert("File too large", "Please choose an image up to 1MB.");
      e.target.value = "";
      return;
    }

    setFile(selected);
  }

  function createHandler(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title || !form.description || !form.deadline) {
      errorAlert("Missing information", "Please fill in all the fields.");
      return;
    }

    if (!file) {
      errorAlert("Missing cover", "Please choose a cover image.");
      return;
    }

    mutate(
      { ...form, file },
      {
        onSuccess: () => {
          successAlert("Survey created successfully");
          router.push("/dashboard");
        },
        onError: (error: any) => {
          const message = error?.response?.data?.message || error?.message;
          errorAlert("Something went wrong", message);
        },
      },
    );
  }

  return (
    <form onSubmit={createHandler} className="flex flex-col gap-4 w-full">
      <InputBlock
        type="text"
        name="title"
        label={t("createSurvey.form.input1.label")}
        description={t("createSurvey.form.input1.description")}
        placeholder={t("createSurvey.form.input1.placeholder")}
        value={form.title}
        onChange={handleChange}
      />
      <InputBlock
        type="textaria"
        name="description"
        label={t("createSurvey.form.input2.label")}
        description={t("createSurvey.form.input2.description")}
        placeholder={t("createSurvey.form.input2.placeholder")}
        value={form.description}
        onChange={handleChange}
      />
      <InputBlock
        type="date"
        name="deadline"
        label={t("createSurvey.form.input3.label")}
        description={t("createSurvey.form.input3.description")}
        placeholder={t("createSurvey.form.input3.placeholder")}
        value={form.deadline}
        onChange={handleChange}
      />
      <div className="flex justify-center items-center flex-col gap-3 ds-bg-light-blue rounded-lg .ds-text-black! p-5">
        <Image src={upload} alt="" />
        <Title size="sm" className="ds-text-black!">
          {t("createSurvey.form.uploadTitle")}
        </Title>
        <Title size="sm" className="ds-text-black!">
          {t("createSurvey.form.or")}
        </Title>
        <Button
          type="button"
          variant="secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          {t("createSurvey.form.choose")}
        </Button>
        <input
          ref={fileInputRef}
          name="file"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
        <Text>
          {file ? file.name : t("createSurvey.form.uploadDescription")}
        </Text>
      </div>
      <Button
        type="submit"
        center={false}
        loading={isPending}
        disabled={isPending}
      >
        {isPending ? "Creating..." : t("createSurvey.btn")}
      </Button>
    </form>
  );
}
