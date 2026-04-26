import Title from "../atoms/Title";
import Text from "../atoms/Text";

export default function Box(props: { title: string; text: string }) {
  return (
    <div className="py-10 px-3 ds-shadow-md flex flex-col gap-4 items-center justify-center w-fit rounded-xl text-center">
      <Title size="md">{props.title}</Title>
      <Text size="lg">{props.text}</Text>
    </div>
  );
}
