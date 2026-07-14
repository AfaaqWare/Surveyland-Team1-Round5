import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { useTranslations } from "next-intl";
export interface Props {
  title: string;
  text: string;
  className?: string;
}
export default function Faqsbox({ title, text, className = "" }: Props) {
  const t = useTranslations();
  return (
    <div
      className={`ds-bg flex flex-col gap-6 rounded-2xl px-4 py-6 ds-shadow-md mt-2 ${className} `}
    >
      <Title
        size="md"
        variant="alt"
        center={false}
        className="normal-case font-bold"
      >
        {t(`${title}`)}
      </Title>
      <Text size="lg" variant="dark" center={false} className="normal-case">
        {t(`${text}`)}
      </Text>
    </div>
  );
}
