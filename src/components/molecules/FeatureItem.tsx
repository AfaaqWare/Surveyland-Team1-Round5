import Text from "../atoms/Text";
import Title from "../atoms/Title";
export default function FeatureItem() {
  return (
    <div className="ds-bg mt-40 ds-container pt-5 px-7 rounded-2xl">
      <Title variant="primary">What is SurveyLand ?</Title>
      <Text>
        SurveyLand is a powerful online application that allows anyone to
        quickly create custom online forms. Its intuitive drag-and-drop user
        interface makes form building incredibly simple, and doesn’t require you
        to write a single line of code. Using Jotform, you can create and
        publish forms, integrate them into your site, and receive responses by
        email.
      </Text>
    </div>
  );
}
