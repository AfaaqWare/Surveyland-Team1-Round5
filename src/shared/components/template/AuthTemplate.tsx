import Logo from "../atoms/logo";
import TextLink from "../atoms/TextLink";
import Text from "../atoms/Text";
import React from "react";
interface Props {
  children: React.ReactNode;
}
export default function AuthTemplate({ children }: Props) {
  return (
    <div className="ds-bg w-full ">
      <div className="ds-container flex justify-between  items-center h-20 ">
        <Logo />
        <Text size="md">
          Don’t have account?{" "}
          <TextLink href="/" className="ds-text-alt font-semibold">
            Apply Now
          </TextLink>
        </Text>
      </div>
      {children}
    </div>
  );
}
