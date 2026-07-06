import React from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Input from "@/shared/components/atoms/Input";

export default function InputBlock({
  label,
  description,
  placeholder,
  type,
  name,
  value,
  onChange,
}: {
  label: string;
  description: string;
  placeholder: string;
  type: "text" | "textaria" | "date";
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  let input = (
    <Input
      type="text"
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
      width="w-full"
    />
  );
  if (type == "textaria") {
    input = (
      <Input
        type="textaria"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        width="w-full"
      />
    );
  } else if (type == "date") {
    input = (
      <Input
        type="date"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className="w-74!"
      />
    );
  }
  return (
    <div className="flex flex-col gap-1">
      <Title size="sm">{label}</Title>
      <Text>{description}</Text>
      {input}
    </div>
  );
}
