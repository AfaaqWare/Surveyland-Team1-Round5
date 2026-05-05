import Fourthfaqsbox from "@/modules/landing/components/Fourthfaqsbox";
import Secondfaqsbox1 from "@/modules/landing/components/Secondfaqsbox1";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import React from "react";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import FaqCardOne from "@/modules/landing/components/FaqCardOne";
import FAQHeader from "@/modules/landing/components/Header";

export default function Page() {
  return (
    <PublicTemplate>
      <div className="container mx-auto px-4">
        <FAQHeader />
        <FaqCardOne
          titleKey="faqPage.cardOne.surveyLandTitle" 
          descriptionKey="faqPage.cardOne.surveyLandDescription" 
        />
      </div>
    </PublicTemplate>
  );
}
      <Fourthfaqsbox />
      <Secondfaqsbox1/>
    </PublicTemplate>
  );
}
