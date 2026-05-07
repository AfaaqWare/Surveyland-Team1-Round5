import Faqsbox from "@/shared/components/molecules/Faqsbox";
import { useTranslations } from "next-intl";

export default function FaqCard9() {
  const t = useTranslations();
  return (
    <div className="mb-10 mt-10">
      <Faqsbox
        title={t("faqsPage.box9.title")}
        text={t("faqsPage.box9.text")}
      />
    </div>
  );
}
