"use client";
import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import { Eye, PiTelegramLogo, TiPencil } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { useCreatePublishLink } from "../../hooks/useCreatePublishLink";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";

interface Prop {
  surveyId: string;
}
export default function SurveyQuestionsHeader({ surveyId }: Prop) {
  const t = useTranslations();
  const { mutate, isPending } = useCreatePublishLink();
  const handlePublish = () => {
    mutate(
      { surveyId },
      {
        onSuccess: () => {
          successAlert(t("dashboard.addQuestion.publishedSuccessfully"));
        },
        onError: () => {
          errorAlert(t("dashboard.addQuestion.publishedFailed"));
        },
      },
    );
  };
  return (
    <div className="flex flex-col gap-3 md:gap-0 md:flex-row md:justify-between">
      <div className="flex flex-col gap-2.5">
        <Text size="lg" variant="dark" className="font-medium">
          {t("dashboard.addQuestion.mySurveys")}
        </Text>
        <Text size="sm" variant="secondary" className="font-medium normal-case">
          {t("dashboard.addQuestion.manageSurvey")}
        </Text>
      </div>
      <div className="flex flex-row gap-3.5 items-center">
        <Button
          variant="secondary"
          className="w-24 h-6 ds-text-secondary text-xs"
        >
          <span className="flex flex-row justify-center items-center gap-1.5">
            <Eye className="ds-text-secondary w-3 h-3 shrink-0" />{" "}
            {t("dashboard.addQuestion.preview")}
          </span>
        </Button>
        <Button
          onClick={handlePublish}
          variant="secondary"
          className="w-24 h-6 ds-text-secondary text-xs"
        >
          {isPending ? (
            t("dashboard.addQuestion.loading")
          ) : (
            <span className="flex flex-row justify-center items-center gap-1.5">
              <TiPencil className="ds-text-secondary w-3 h-3 shrink-0" />{" "}
              {t("dashboard.addQuestion.publish")}
            </span>
          )}
        </Button>
        <Button
          variant="primary"
          size="xs"
          className="w-28 h-6 whitespace-nowrap"
        >
          <span className="flex flex-row items-center gap-1.5">
            <PiTelegramLogo className="w-3 h-3 shrink-0" />{" "}
            {t("dashboard.addQuestion.openBuilder")}
          </span>
        </Button>
      </div>
    </div>
  );
}
