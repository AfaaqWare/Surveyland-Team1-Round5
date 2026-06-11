import DashboardHeader from "@/modules/dashboard/components/molecules/dashboard-header";
import CreateForm from "@/modules/dashboard/components/organisms/create-form";
import { useTranslations } from "next-intl";

export default function page() {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-11 items-start ">
      <DashboardHeader
        title="Create Survey"
        subtitle="Create a new Survey and start collecting responses"
      />
      <CreateForm />
    </div>
  );
}
