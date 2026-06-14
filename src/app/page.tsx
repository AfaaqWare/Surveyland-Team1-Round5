import SectionImgCards from "@/modules/landing/components/SectionImgCards";
import HeroSection from "@/shared/components/organisms/HeroSection";
import SectionHow from "@/modules/landing/components/SectionHow";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import Pricing from "@/modules/landing/components/Pricing";
import SectionImgCardReem from "@/modules/landing/components/SectionImgCardReem";
import SectionCard4 from "@/modules/landing/components/SectionCard4";
import SectionCard2 from "@/modules/landing/components/SectionCard1";
import EditSurvey from "@/modules/EditSurvey/component/template/EditSurvey";
export default function page() {
  return (
    <PublicTemplate>
      <HeroSection />
      <SectionHow />
      <EditSurvey />
      <SectionImgCards />
      <SectionCard2 />
      <SectionImgCardReem />
      <SectionCard4 />
      <Pricing />
    </PublicTemplate>
  );
}
