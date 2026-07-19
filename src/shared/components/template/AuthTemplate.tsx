import Logo from "../atoms/logo";
import TextLink from "../atoms/TextLink";
import Text from "../atoms/Text";
import React from "react";
import { useTranslations } from "next-intl";
interface Props {
  children: React.ReactNode;
}
export default function AuthTemplate({ children }: Props) {
  const t=useTranslations();
  return (
    <div className="ds-bg w-full ">
      <div className="ds-container flex justify-between  items-center h-20 ">
        <Logo />
        <Text size="md">
          {t("auth.sign-in.don'tHave")}{" "}
          <TextLink href="/" className="ds-text-alt font-semibold">
            {t("auth.sign-in.apply")}
          </TextLink>
        </Text>
      </div>
      {children}
    </div>
  );
}
