import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface FAQcardProps {
  titleKey: string;
  descriptionKey: string;
}

export default function FAQcard({
  titleKey,
  descriptionKey,
}: FAQcardProps) {
  const t = useTranslations();

  return (
    <div className="
  border-2 border-cyan-500 
  rounded-2xl 
  bg-surface-0 dark:bg-surface-900 
  text-surface-900 dark:text-surface-0 
  p-6 max-w-6xl 
  transition-all duration-300
  hover:shadow-md
">
      <div className="space-y-6">
        <Title variant="primary">
          {t(titleKey)}
        </Title>

        <Text>
          {t(descriptionKey)}
        </Text>
      </div>
    </div>
  );
}