import Fourthfaqsbox from "@/modules/landing/components/Fourthfaqsbox";
import FifthFaqBox from "@/modules/landing/components/molecules/FifthFaqBox";
import Secondfaqsbox1 from "@/modules/landing/components/Secondfaqsbox1";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import FaqCardOne from "@/modules/landing/components/FaqCardOne";
import FAQHeader from "@/modules/landing/components/Header";
import FAQ3Box from "@/modules/landing/components/FAQ3Box";
import FaqCard9 from "@/modules/landing/components/FaqCard9";

export default function Page() {
  return (
    <PublicTemplate>
      <div className="container mx-auto px-4">
        <FAQHeader />
        <FaqCardOne
          titleKey="faqsPage.cardOne.surveyLandTitle"
          descriptionKey="faqsPage.cardOne.surveyLandDescription"
        />
        <Secondfaqsbox1 />
        <FAQ3Box />
        <Fourthfaqsbox />
        <FifthFaqBox />
        
        <FaqCard9/>

      </div>
    </PublicTemplate>
  );
}
