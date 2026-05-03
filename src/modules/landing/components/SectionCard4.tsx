import Card4Content from "@/shared/components/molecules/Card4Content";
import CardTitle from "@/shared/components/molecules/CardTitle";
import { useTranslations } from "next-intl";
export default function SectionCard4(){
    const t=useTranslations();
    return(
        <div className="flex flex-col gap-3">
            <CardTitle title="homePage.fifthSection.header.title" titlehighlight="homePage.fifthSection.header.titlehighlight" text="homePage.fifthSection.header.text"/>
            <Card4Content/>
        </div>

    );
}