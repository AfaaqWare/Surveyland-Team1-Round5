import HeroSections  from "@/shared/components/organisms/HeroSections"
import {hero} from "@/assets/images/images";
import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";

export default function HeroSectionYara() {
  const t = useTranslations("hero");
  return (
    <div>
        <HeroSections 

        title={
          <>
        
        <Title size="xxl">{t("title1")}{" "} 
        <span className="ds-text-alt">{t("title2")}{" "} </span> 
        {t("title3")}{" "} 
        <span className="ds-text-alt">{t("title4")}{" "} </span> 
        {t("title5")}{" "} 
        </Title>
                   
         </>}

         text="hero.text"
         btn1="hero.btn1"
         btn2="hero.btn2"
         img={hero}/>
    </div>
  )
}
