import SectionImgCards from "@/modules/landing/components/SectionImgCards";
import HeroSection from "@/shared/components/organisms/HeroSection";
import HeroSectionYara from "@/modules/landing/components/HeroSectionYara";
import FAQcard from "@/shared/components/molecules/FAQ card/FAQcard";
import SectionHow from "@/shared/components/organisms/SectionHow";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import TopCard from "@/shared/components/molecules/TopCard";
import Heading from "@/shared/components/molecules/Heading";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import TradingAction from "@/shared/components/organisms/TradingAction";
import { SmallBox } from "@/shared/components/molecules/SmallBox";
import Pricing from "@/modules/landing/components/Pricing";
export default function page() {
  return (
    <PublicTemplate>
      <SectionImgCards />
  
  
  <Pricing/>  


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
    <HeroSection/>

    <TradingAction />
        <HeroSectionYara/>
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
