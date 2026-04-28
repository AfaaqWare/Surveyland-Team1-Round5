import React from "react";
import { cn } from "@/lib/cn";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

export interface SmallBoxProps {
  value: string | number;
  label: string;
  className?: string;
}

export const SmallBox: React.FC<SmallBoxProps> = ({
  value,
  label,
  className = "",
}) => {
  return (
    <div
      className={cn(
        "inline-flex  flex-col items-center justify-center ds-bg ds-rounded-xl ds-shadow-md gap-1 px-[54px] py-[32px]",
        className,
      )}
    >
      <Title
        size="md"
        variant="dark"
        center={false}
        className="p-0 font-semibold normal-case"
      >
        {value}
      </Title>
      <Text
        size="sm"
        variant="dark"
        center={false}
        className="p-0 font-bold uppercase tracking-widest"
      >
        {label}
      </Text>
    </div>
  );
};

export default SmallBox;
