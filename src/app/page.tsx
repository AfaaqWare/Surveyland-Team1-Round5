import FAQcard from "@/shared/components/molecules/FAQ card/FAQcard";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { SmallBox } from "@/shared/components/molecules/SmallBox";
export default function page() {
  return (
    <PublicTemplate>

    <SmallBox 
        value="$45,345,654" 
        label="All Time Trade Value" 
        className="mt-10"
      />

<FAQcard
  titleKey="faq.surveyLandTitle"
  descriptionKey="faq.surveyLandDescription"
/>
    </PublicTemplate>
  );
}
