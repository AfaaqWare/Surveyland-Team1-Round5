import DashboardHeader from "@/modules/dashboard/components/molecules/dashboard-header";
import CreateForm from "@/modules/dashboard/components/organisms/create-form";
import { useTranslations } from "next-intl";

export default function Page() {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-11 items-start p-4 pt-6">
      <DashboardHeader
        title={t("createSurvey.pageTitle")}
        subtitle={t("createSurvey.pageDescription")}
      />
      <CreateForm />
    </div>
  );
}
