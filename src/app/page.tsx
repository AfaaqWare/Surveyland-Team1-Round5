import FAQcard from "@/shared/components/molecules/FAQ card/FAQcard";
import SectionHow from "@/shared/components/organisms/SectionHow";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import TopCard from "@/shared/components/molecules/TopCard";
import Heading from "@/shared/components/molecules/Heading";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import TradingAction from "@/shared/components/organisms/TradingAction";
export default function page() {
  return (
    <PublicTemplate>

    <TradingAction />

<FAQcard
  titleKey="faq.surveyLandTitle"
  descriptionKey="faq.surveyLandDescription"
/>
  
    </PublicTemplate>
  );
}
