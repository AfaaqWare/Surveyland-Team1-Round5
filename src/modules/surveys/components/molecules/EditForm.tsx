"use client";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Image from "next/image";
import Input from "@/shared/components/atoms/Input";
import Button from "@/shared/components/atoms/Button";
import { FileText, PiTelegramLogo } from "@/assets/icons/icons";
import { FormEvent, useState } from "react";
import { useUpdateSurvey } from "../../hooks/useUpdateSurvey";
import { useTranslations } from "next-intl";
import { useGetSurveyById } from "@/modules/dashboard/surveys/hooks/useGetSurveyById";
import { useAlerts } from "@/shared/hooks/useAlert";
interface Prop {
  surveyId: string;
}
export default function EditForm({ surveyId }: Prop) {
    const { successAlert, errorAlert } = useAlerts();
  const t = useTranslations();
  const { mutate, isPending } = useUpdateSurvey();
  const { data, isPending: isPendingImage } = useGetSurveyById({ surveyId });
  const [formInputs, setFormInputs] = useState({
    title: "",
    description: "",
    deadline: "",
    status: "draft",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormInputs({ ...formInputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formInputs,
      deadline: new Date(formInputs.deadline).toISOString(),
    };
    mutate(
      { surveyId, form: payload },
      {
        onSuccess: () => {
          successAlert(t("dashboard.editSurvey.succeeded"));
        },
        onError: () => {
          errorAlert(t("dashboard.editSurvey.failed"));
        },
      },
    );
  };
  const handleCancelData = () => {
    setFormInputs({
      title: "",
      description: "",
      deadline: "",
      status: "draft",
    });
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="ds-p-lg w-full flex flex-col gap-8"
    >
      {/* Form */}
      <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between">
        {/* Form Content */}
        <div className="w-full lg:w-3/5 ds-bg flex flex-col gap-6 p-4.5 rounded-md">
          {/* Title */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.title")}{" "}
              <span className="text-red-600">*</span>
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subtitle")}
            </Text>
            <Input
              placeholder={t("dashboard.editSurvey.titlePlaceholder")}
              className="ds-border-gray p-2"
              name="title"
              value={formInputs.title}
              onChange={handleChange}
            />
          </div>
          {/* Description */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.description")}{" "}
              <span className="text-red-600">*</span>
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subdescription")}
            </Text>
            <textarea
              placeholder={t("dashboard.editSurvey.descriptionPlaceholder")}
              className="w-full h-29 ds-border-gray p-2 rounded-md"
              name="description"
              value={formInputs.description}
              onChange={handleChange}
            />
          </div>
          {/* Deadline */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.deadline")}{" "}
              <span className="text-red-600">*</span>
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subdeadline")}
            </Text>
            <Input
              type="datetime-local"
              className="ds-border-gray p-2"
              name="deadline"
              value={formInputs.deadline}
              onChange={handleChange}
            />
          </div>
          {/* Status */}
          <div className="flex flex-col gap-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.status")}
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.substatus")}
            </Text>
            <select
              className="ds-border-gray p-2 rounded-md"
              name="status"
              value={formInputs.status}
              onChange={handleChange}
            >
              <option value="draft">🟡 Draft</option>
              <option value="published">🟢 Published</option>
              <option value="closed">🔴 Closed</option>
            </select>
          </div>
        </div>
        {/* Image */}
        <div className="ds-bg flex flex-col gap-3 p-4 rounded-md">
          <div className="flex flex-col gap-2 p-2.5">
            <Title size="sm" variant="primary">
              {t("dashboard.editSurvey.image")}
            </Title>
            <Text size="xs" variant="secondary" className="normal">
              {t("dashboard.editSurvey.subimage")}
            </Text>
          </div>
          {isPendingImage ? (
            t("dashboard.editSurvey.loading")
          ) : !data ? (
            t("dashboard.editSurvey.surveynotfound")
          ) : data.cover ? (
            <Image
              src={data.cover}
              alt={t("dashboard.editSurvey.surveyimage")}
              width={336}
              height={360}
              className="w-84 h-90"
            />
          ) : (
            <FileText className="w-84 h-90 text-gray-300 dark:text-gray-600" />
          )}
        </div>
      </div>
      {/* Buttons */}
      <div className="ds-bg h-22 flex flex-row justify-between items-center p-2 lg:p-4.5 rounded-md">
        <Button
          onClick={handleCancelData}
          disabled={
            formInputs.title === "" &&
            formInputs.description === "" &&
            formInputs.deadline === "" &&
            formInputs.status === "draft"
          }
          size="sm"
          variant="outline1"
          className="ds-border-sm w-25 lg:w-34 h-9"
        >
          {t("dashboard.editSurvey.cancel")}
        </Button>
        <Button
          type="submit"
          disabled={
            formInputs.title === "" ||
            formInputs.deadline === "" ||
            formInputs.description === ""
          }
          size="sm"
          variant="primary"
          className="w-35 lg:w-45 h-9"
        >
          {isPending ? (
            t("dashboard.editSurvey.loading")
          ) : (
            <span className="flex items-center gap-3">
              <PiTelegramLogo className="w-6 h-6" />{" "}
              {t("dashboard.editSurvey.save")}
            </span>
          )}
        </Button>
      </div>
    </form>
  );
}
