import Faqsbox from "@/shared/components/molecules/Faqsbox";
import { useTranslations } from "next-intl";

export default function FAQ7Box() {
  const t = useTranslations();
  return (
    <div className="mb-10 mt-10">
      <Faqsbox
        title={t("faqsPage.box7.title")}
        text={t("faqsPage.box7.text")}
      />
    </div>
  );
}
