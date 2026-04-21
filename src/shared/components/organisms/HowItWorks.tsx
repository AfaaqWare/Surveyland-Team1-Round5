import { useTranslations } from "next-intl";
import Text from "@/shared/components/atoms/Text";

export default function HowItWorks() {
  const t = useTranslations();
  return (
    <section className="ds-py-3xl">
      <h2 className="text-center font-bold ds-text-xl mb-3">
        <span className="ds-text-primary">
          {t("HomePage.howItWorks.titleAlt")}
        </span>{" "}
        <span className="ds-text-alt">{t("HomePage.howItWorks.title")}</span>
      </h2>
      <Text variant="secondary" center={true}>
        {t("HomePage.howItWorks.subtitle")}
      </Text>
    </section>
  );
}
