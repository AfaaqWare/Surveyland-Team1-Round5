import FAQcard from "@/shared/components/molecules/FAQ card/FAQcard";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
export default function page() {
  return (
    <PublicTemplate>
<FAQcard
  titleKey="faq.surveyLandTitle"
  descriptionKey="faq.surveyLandDescription"
/>
    </PublicTemplate>
  );
}
