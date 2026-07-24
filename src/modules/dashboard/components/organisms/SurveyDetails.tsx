"use client";

import { useSurveyDetails } from "../../hooks/useSurveyDetils";
import Images from "@/shared/components/atoms/Images";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { usePathname, useRouter } from "next/navigation";
import Button from "@/shared/components/atoms/Button";
import { usePublishSurvey } from "../../hooks/usePublishSurvey";
import {
  Calendar,
  ClipboardList,
  Clock9,
  Link as LinkIcon,
  Eye,
  Pencil,
  Trash,
} from "@/assets/icons/icons";
import Icon from "@/shared/components/atoms/Icon";
import HeaderDashboard from "../molecules/HeaderDashboard";
import ActionButton from "../molecules/ActionButton";
import Loading from "@/app/loading";
import { useDeleteSurveys } from "@/modules/surveys/hooks/useDeleteSurveys";
import { useAlerts } from "@/shared/hooks/useAlert";
import { useTranslations } from "next-intl";

interface Props {
  surveyId: string;
}

export default function SurveyDetails({ surveyId }: Props) {
  const { survey, isLoading, isError } = useSurveyDetails(surveyId);
  const { mutate, data, isPending } = usePublishSurvey();
  const { mutate: deleteSurvey, isPending: isDeleting } = useDeleteSurveys();
  const router = useRouter();
  const { successAlert, errorAlert, confirmAlert } = useAlerts();
  const pathname = usePathname();
  const t= useTranslations("dashboard.getSurvey");

  if (isLoading) {
    return <Loading />;
  }
  if (!survey) return null;
  if (isError) {
    return <div>Something went wrong</div>;
  }
  const publicLink = data?.link || survey.link;

  const mcqCount = survey.questions.filter((q) => q.type === "mcq").length;
  const textAreaCount = survey.questions.filter(
    (q) => q.type === "textarea",
  ).length;
  const recentQuestions = survey.questions.slice(0, 3);

  const handleDelete = async () => {
    console.log("surveyId prop:", surveyId);
    console.log("survey.id from API:", survey.id);

    const confirmed = await confirmAlert();
    if (!confirmed) return;

    deleteSurvey(surveyId, {
      onSuccess: () => {
        successAlert();
        router.push("/dashboard/surveys");
      },
      onError: () => {
        errorAlert();
      },
    });
  };
  const formattedCreatedDate = survey.createdAt
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      })
        .format(new Date(survey.createdAt))
        .replace(",", " -")
    : "";
    const formattedDeadlineDate = survey.deadline
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      })
        .format(new Date(survey.deadline))
        .replace(",", " -")
    : "";

  return (
    <div className="ds-container">
      <HeaderDashboard
        title="surveys.header.title"
        text="surveys.header.subtitle"
        isBtn={true}
        selectedSurveyId={survey.id}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 w-full gap-10 p-5 ds-bg rounded-lg">
        <div className="col-span-1">
          {survey.cover ? (
            <Images
              src={survey.cover}
              alt={survey.title}
              width={500}
              height={500}
              className="object-cover rounded-xl"
              priority
            />
          ) : (
            <div className="w-full h-full min-h-[300px] flex items-center justify-center rounded-xl bg-gray-100">
              <Text size="sm" variant="secondary">
                No cover image
              </Text>
            </div>
          )}
        </div>
        <div className="flex flex-col items-start justify-around gap-4 py-12 px-3 col-span-2">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="px-5 py-1 rounded-md bg-gray-100">
                <Text className="capitalize ds-text-sm">{survey.status}</Text>
              </div>
              <Button
                loading={isPending}
                onClick={() => mutate(surveyId)}
                size="sm">
                {t("publish")}
              </Button>
            </div>

            <Title className="ds-text-2xl mb-6">{survey.title}</Title>

            <Text className="ds-text-secondary max-w-3xl mt-6">
              {survey.description}
            </Text>

            <div className="flex justify-around items-center gap-10 mt-6">
              <div className="flex gap-2">
                <Icon IconComponent={Calendar} />
                <Text size="sm">{t("createdAt")} {" "} {formattedCreatedDate}</Text>
              </div>
              <div className="flex gap-2">
                <Icon IconComponent={ClipboardList} />
                <Text size="sm" className="whitespace-nowrap">{t("questions")} {" "} {survey.questions.length}</Text>
              </div>
              <div className="flex gap-2">
                <Icon IconComponent={Calendar} />
                <Text size="sm">{t("deadline")} {" "} {formattedDeadlineDate}</Text>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Overview */}
        <div className="ds-bg p-5 rounded-lg">
          <Title size="sm" className="mb-5 font-bold">
            {t("overview")}
          </Title>
          <div className="flex gap-3 w-full mb-3">
            <Icon IconComponent={Clock9} size={20} color="secondary" />
            <Text size="sm">{t("surveyId")}</Text>
            <Text size="sm">{survey.id}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3">
            <Icon IconComponent={Clock9} size={20} color="secondary" />
            <Text size="sm">{t("status")}</Text>
            <Text size="sm">{survey.status}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3">
            <Icon IconComponent={Clock9} size={20} color="secondary" />
            <Text size="sm">{t("createdAt")}</Text>
            <Text size="sm">{survey.createdAt}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3">
            <Icon IconComponent={Clock9} size={20} color="secondary" />
            <Text size="sm">{t("updatedAt")}</Text>
            <Text size="sm">{survey.updatedAt}</Text>
          </div>
          <div className="flex gap-3 w-full mb-3">
            <Icon IconComponent={LinkIcon} size={20} color="secondary" />
            <Text size="sm">{t("link")}</Text>
            <Text size="sm">{publicLink || "No Published yet"}</Text>
          </div>
        </div>

        {/* Questions */}
        <div className="ds-bg p-5 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <Title size="sm" className="font-bold">
              {t("questions")} {" "} ({survey.questions.length})
            </Title>
          </div>

          <div className="flex gap-3 mb-4">
            <div className="flex-1 flex items-center gap-2 ds-border-gray rounded-md px-3 py-2">
              <Icon IconComponent={ClipboardList} size={18} color="secondary" />
              <Text size="xs">{t("mcq")}</Text>
              <Text size="sm" className="ml-auto font-semibold">
                {mcqCount}
              </Text>
            </div>
            <div className="flex-1 flex items-center gap-2 ds-border-gray rounded-md px-3 py-2">
              <Icon IconComponent={ClipboardList} size={18} color="secondary" />
              <Text size="sm">{t("textarea")}</Text>
              <Text size="sm" className="ml-auto font-semibold">
                {textAreaCount}
              </Text>
            </div>
          </div>

          <Text size="sm" className="font-semibold mb-2">
            {t("recent")}
          </Text>
          <div className="flex flex-col gap-2 mb-3">
            {recentQuestions.map((q, i) => (
              <div
                key={q.qid}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-md bg-gray-50">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500 text-white text-xs">
                    {i + 1}
                  </div>
                  <Text size="sm" className="truncate">
                    {q.questionText}
                  </Text>
                </div>
                <Text size="sm" className="shrink-0 ds-text-alt">
                  {q.type === "mcq" ? "Multiple Choice" : "Text Area"}
                </Text>
              </div>
            ))}
          </div>

          <ActionButton
            icon={ClipboardList}
            label={t("addAQuestion")}
            href={`/dashboard/surveys/${surveyId}/addQuestion`}
          />
        </div>

        {/* Quick Actions */}
        <div className="ds-bg p-5 rounded-lg">
          <Title size="sm" className="mb-4 font-bold">
            {t("quick")}
          </Title>
          <ActionButton
            icon={Pencil}
            label={t("edit")}
            href={`/dashboard/surveys/${surveyId}/editSurvey`}
          />
          <ActionButton
            icon={Eye}
            label={t("preview")}
            href={`/dashboard/surveys/${surveyId}/preview`}
          />
          <ActionButton
            icon={Trash}
            label={t("delete")}
            variant="red"
            iconColor="red"
            onClick={handleDelete}
            loading={isDeleting}
          />
        </div>
      </div>
    </div>
  );
}
