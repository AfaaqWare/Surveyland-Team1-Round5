import TextHighlight from "../atoms/TextHighlight";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { useTranslations } from "next-intl";
export interface Props {
  title: string;
  titlehighlight: string;
  text?: string;
  center?: boolean;
}

export default function BoxesAboutHeading({
  title,
  titlehighlight,
  text,
  center = false,
}: Props) {
  const t = useTranslations();
  return (
    <div
      className={`flex flex-col gap-4 ${center ? "items-center" : "items-start"}`}>
      <Title size="xl" variant="primary" center={center}>
        {t(title)}
        <TextHighlight className="ms-2">{t(titlehighlight)}</TextHighlight>
      </Title>
      {text && (
        <Text size="lg" variant="secondary" center={center}>
          {t(text)}
        </Text>
      )}
    </div>
  );
}
