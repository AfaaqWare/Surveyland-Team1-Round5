import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

export default function Description() {
    return (
        <div>
            <Title size="lg" variant="dark" center={false}>
                Edit Survey
            </Title>
            <Text size="md" variant="secondary" center={false}>
                you can Edit your Survey
            </Text>
        </div>
    );
}
