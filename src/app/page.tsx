import SectionHow from "@/shared/components/organisms/SectionHow";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import TopCard from "@/shared/components/molecules/TopCard";
import Heading from "@/shared/components/molecules/Heading";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
export default function page() {
  return (
    <PublicTemplate>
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
