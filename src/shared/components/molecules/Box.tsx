import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { ReactNode } from "react";
import { useTranslations } from "next-intl";
interface Props {
  text: string;
  title: string;
}
export default function Box({
  text = "Choose a template or start from scratch using our easy-to-use builder",
  title = "Create Your Survey",
}: Props) {
  const t = useTranslations();
  return (
    <div className="ds-bg  rounded-lg p-5">
      <Title variant="primary" size="sm" center={true}>
        {t(title)}
      </Title>
      <Text variant="disabled" size="sm" className="pt-3">
        {t(text)}
      </Text>
    </div>
  );
}
