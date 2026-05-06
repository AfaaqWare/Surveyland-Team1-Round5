import SectionImgCards from "@/modules/landing/components/SectionImgCards";
import HeroSection from "@/shared/components/organisms/HeroSection";
import SectionHow from "@/modules/landing/components/SectionHow";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import TopCard from "@/shared/components/molecules/TopCard";
import Heading from "@/shared/components/molecules/Heading";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import TradingAction from "@/shared/components/organisms/TradingAction";
import Pricing from "@/modules/landing/components/Pricing";
import SmallBox from "@/shared/components/molecules/SmallBox";
import SectionImgCardReem from "@/modules/landing/components/SectionImgCardReem";
import SectionCard4 from "@/modules/landing/components/SectionCard4";
import SectionCard2 from "@/modules/landing/components/SectionCard1";

export default function page() {
  return (
    <PublicTemplate>
      <HeroSection />
      <SectionHow />

      <SmallBox
        value="$45,345,654"
        label="All Time Trade Value"
        className="mt-10"
      />

      <SectionImgCards />
      <SectionCard2 />
      <SectionImgCardReem />
      <SectionCard4 />
      <Pricing />
    </PublicTemplate>
  );
}
