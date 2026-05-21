"use client";
import React, { useState, useRef, ChangeEvent, useEffect } from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import AvatarSection from "../molecules/AvatarSection";
import FormField from "../molecules/FormField";
import SelectField from "../atoms/SelectField";
import { useUpdateProfile } from "../../hooks/useUpdateProfile";
import { useGetProfile } from "../../hooks/useGetProfile";
import { successAlert, errorAlert } from "@/shared/utils/sweetAlert";
import { UpdateProfilePayload } from "../../api/updateProfile";
import { useTranslations } from "next-intl";

const COUNTRIES = [
  "Egypt",
  "United States",
  "United Kingdom",
  "Saudi Arabia",
  "UAE",
  "Netherlands Antilles",
  "Germany",
  "France",
  "Canada",
  "Australia",
];

const LANGUAGES = ["English", "Arabic", "French", "German", "Spanish"];

export default function EditProfileForm() {
  const t = useTranslations("dashboard.profile");
  const { mutate, isPending } = useUpdateProfile();
  const { data, isLoading } = useGetProfile();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    language: "",
    password: "",
  });

  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (data) {
      setForm((prev) => ({
        ...prev,
        name: data.name ?? "",
        email: data.email ?? "",
      }));
      const imageUrl = data.image?.replace("https://", "http://");
      setAvatar(imageUrl ?? null);
    }
  }, [data]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAvatarUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setAvatar(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: UpdateProfilePayload = {
      name: form.name,
      password: form.password.trim() ? form.password : undefined,
      image: avatarFile || undefined,
    };

    if (form.password.trim()) payload.password = form.password;

    mutate(payload as any, {
      onSuccess: () => successAlert(t("successMessage")),
      onError: (error: any) => {
        const msg = error?.response?.data?.message || error?.message;
        errorAlert(msg || t("errorMessage"));
      },
    });
  };

  return (
    <div className="w-full">
      <div className="ds-bg rounded-2xl shadow-sm p-8">
        {/* Header */}
        <div className="mb-8 text-start">
          <Title size="xl" variant="dark" className="font-semibold mb-2">
            {t("title")}
          </Title>
          <Text size="md" variant="secondary" center={false}>
            {t("subtitle")}
          </Text>
        </div>

        {/* Avatar */}
        <AvatarSection
          avatar={avatar}
          fileInputRef={fileInputRef}
          onUpload={handleAvatarUpload}
          onRemove={handleRemovePhoto}
          uploadLabel={t("uploadPhoto")}
          removeLabel={t("removePhoto")}
        />

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label={t("userName")} htmlFor="name">
              <InputForm
                id="name"
                type="text"
                name="name"
                placeholder="Frederick Hane"
                value={form.name}
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-4"
              />
            </FormField>

            <FormField label={t("phoneNumber")} htmlFor="phone">
              <InputForm
                id="phone"
                type="tel"
                name="phone"
                placeholder="520-631-1454"
                value={form.phone}
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-4"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label={t("email")} htmlFor="email">
              <InputForm
                id="email"
                type="email"
                name="email"
                placeholder="Gabriella.McKenzie71@gmail.com"
                value={form.email}
                onChange={handleChange}
                disabled
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-4 opacity-60"
              />
            </FormField>

            <FormField label={t("country")} htmlFor="country">
              <SelectField
                id="country"
                name="country"
                value={form.country}
                onChange={handleChange}
                options={COUNTRIES}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label={t("password")} htmlFor="password">
              <InputForm
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-4 pr-12"
              />
            </FormField>

            <FormField label={t("language")} htmlFor="language">
              <SelectField
                id="language"
                name="language"
                value={form.language}
                onChange={handleChange}
                options={LANGUAGES}
              />
            </FormField>
          </div>

          {/* Save */}
          <div className="mt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              center={false}
              disabled={isPending}
              className="h-10 px-8 disabled:opacity-50 disabled:cursor-not-allowed">
              {isPending ? t("saving") : t("saveChanges")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}