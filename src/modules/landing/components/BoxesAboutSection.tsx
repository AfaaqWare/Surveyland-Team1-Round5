import BoxesAboutHeading from "@/shared/components/molecules/BoxesAboutHeading";
import BoxesAboutCards from "./BoxesAboutCards";

export default function BoxesAboutSection() {
  return (
    <div className="flex flex-col gap-6 lg:gap-12 px-5 my-20  ds-container">
      <BoxesAboutHeading
        title="aboutPage.BoxesSection.heading.title"
        titlehighlight="aboutPage.BoxesSection.heading.titlehighlight"
        text="aboutPage.BoxesSection.heading.text"
        center={true}
      />
      <BoxesAboutCards />
    </div>
  );
}
