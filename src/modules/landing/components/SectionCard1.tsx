
import Card2Content from "@/shared/components/molecules/Card2Content";
import CardTitle from "@/shared/components/molecules/CardTitle";
import { useTranslations } from "next-intl";    
export default function SectionCard2(){
    const t=useTranslations();
    return(
        <div className="flex flex-col gap-3">
            <CardTitle title="homePage.secondSection.header.title" titlehighlight="homePage.secondSection.header.titlehighlight" text="homePage.secondSection.header.text"/>
            <Card2Content/>
        </div>   
    );
}    