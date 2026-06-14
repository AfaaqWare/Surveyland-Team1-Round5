import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

export default function Description() {
  return (
    <div className="flex flex-col gap-2 mb-6">
      <Title size="lg" variant="dark" center={false}>
        Edit Survey
      </Title>
      <Text size="md" variant="secondary" center={false}>
        Provide the necessary information to customize and configure your survey parameters.
      </Text>
    </div>
  );
}
