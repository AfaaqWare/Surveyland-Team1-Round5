import FAQcard from "@/shared/components/molecules/FAQ card/FAQcard";
import SectionHow from "@/shared/components/organisms/SectionHow";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import TopCard from "@/shared/components/molecules/TopCard";
import Heading from "@/shared/components/molecules/Heading";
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
      {
        // For Test
        /* <TopCard
        sectionDescription={
          <>
            2.Event <TextHighlight>FeedBack</TextHighlight>
          </>
        }
        textLink={{ label: "View All", href: "/features" }}
      /> */
      }
      Home
        /// Just For Test The Components
        /* <Heading
        title={
          <>
            How It <TextHighlight>Works</TextHighlight>
          </>
        }
        subtitle="Get started in just 3 simple steps"
      /> */
      }
      home
      <SectionHow></SectionHow>
    </PublicTemplate>
  );
}
