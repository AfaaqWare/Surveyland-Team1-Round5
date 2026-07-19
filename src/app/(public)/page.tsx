import SectionImgCards from "@/modules/landing/components/SectionImgCards";
import HeroSection from "@/shared/components/organisms/HeroSection";
import SectionHow from "@/modules/landing/components/SectionHow";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import Pricing from "@/modules/landing/components/Pricing";
import SectionImgCardReem from "@/modules/landing/components/SectionImgCardReem";
import SectionCard4 from "@/modules/landing/components/SectionCard4";
import SectionCard2 from "@/modules/landing/components/SectionCard1";
import { sectionHowData } from "@/modules/landing/utils/data";

export default function page() {
  return (
    <PublicTemplate>
      <HeroSection />
      <SectionHow namespace="homePage.howSection" data={sectionHowData} />
      <SectionImgCards />
      <SectionCard2 />
      <SectionImgCardReem />
      <SectionCard4 />
      <Pricing />
    </PublicTemplate>
  );
}
