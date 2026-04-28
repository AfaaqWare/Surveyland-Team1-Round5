import Title from "../atoms/Title";
import Text from "../atoms/Text";
import Button from "../atoms/Button";
import { ReactNode } from "react";
import { useTranslations } from "next-intl";

export interface Props {
  children?: ReactNode;
  title?: string;
  price?: string;
  responses?: string;
  btnname?: string;
}

export default function PricingCard({
  children,
  title = "Basic",
  price = "Free forever",
  responses = "100 responses",
  btnname = "Get Started",
}: Props) {
  const t=useTranslations()
  return (
    <div className="w-56 h-78 ds-border-sm ds-rounded-lg py-12 px-6 ds-shadow-sm flex flex-col justify-between items-center hover:scale-105 hover:bg-[#DBF8FA]">
      <div className="w-38 h-31.5 flex flex-col gap-11">
        <Title size="md" variant="primary" center={true}>
          {t(title)}
        </Title>
        <div className="w-38 h-11.5 flex flex-col gap-2">
          <Text size="md" variant="secondary">
            {t(price)}
          </Text>
          <Text size="md" variant="secondary">
            {t(responses)}
          </Text>
        </div>
      </div>
      <Button
        size="md"
        variant="primary"
        className="!ds-bg-primary-200 h-10 w-43.5"
      >
        {t(btnname)}
      </Button>
    </div>
  );
}
