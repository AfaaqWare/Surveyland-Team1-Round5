import Card2Content from "@/shared/components/molecules/Card2Content";
import CardTitle from "@/shared/components/molecules/CardTitle";
export default function SectionCard2() {
  return (
    <div className="flex flex-col gap-3 ds-container">
      <CardTitle
        title="homePage.secondSection.header.title"
        titlehighlight="homePage.secondSection.header.titlehighlight"
        text="homePage.secondSection.header.text"
      />
      <Card2Content />
    </div>
  );
}
