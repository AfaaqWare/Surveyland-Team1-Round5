import Card4Content from "@/shared/components/molecules/Card4Content";
import CardTitle from "@/shared/components/molecules/CardTitle";
export default function SectionCard4() {
  return (
    <div className="flex flex-col gap-3 ds-container">
      <CardTitle
        title="homePage.fifthSection.header.title"
        titlehighlight="homePage.fifthSection.header.titlehighlight"
        text="homePage.fifthSection.header.text"
      />
      <Card4Content />
    </div>
  );
}
