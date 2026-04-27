import Images from "../atoms/Images";
import TextHighlight from "../atoms/TextHighlight";
import { HeroContent } from "../molecules/HeroContent";

const HeroSection = () => {
  return (
    <div className="flex pt-10   pb-6 mt-20 ds-gap-6xl">
      <HeroContent
        title={
          <>
           Turn<TextHighlight>Questions</TextHighlight>  into Clarity and Transform <TextHighlight>Responses</TextHighlight> into Valuable Insights
          </>
        }
        text="Effortlessly build surveys that deliver the answers you need to grow, improve, and connect with your audience."
        textB1="Create Your Survey"
        textB2="See How It Works"
        width={640}
        height={402}
      />
      <Images
        src="/assets/images/heroimage.png"
        alt="Hero"
        width={488}
        height={482}
      />
    </div>
  );
};

export default HeroSection;
