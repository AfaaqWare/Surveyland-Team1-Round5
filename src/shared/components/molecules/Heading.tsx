import Title from "../atoms/Title";
import Text from "../atoms/Text";

interface HeadingProps {
  title: React.ReactNode;
  subtitle?: string;
}

export default function Heading({ title, subtitle }: HeadingProps) {
  return (
    <>
      <Title variant="secondary" center>
        {title}
      </Title>

      {subtitle && <Text>{subtitle}</Text>}
    </>
  );
}
