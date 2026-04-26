import HeroBox from "../molecules/heroSection/HeroBox";
import Title from "../atoms/Title"
import Text from "../atoms/Text"
import { useTranslations } from "next-intl";
import Floating from "@/app/animations/floating";
import Images from "../atoms/Images";
import Button from "../atoms/Button"

interface props{
  title:string;
  text:string;
  btn1:string;
  btn2:string;
  img:string;
}
export default function HeroSections({title,text,btn1,btn2,img}:props) {
  const t=useTranslations()
  return (
    <div className="flex items-center justify-between ">
        <div className="flex flex-col gap-y-8 w-[640px] h-[402]  justify-center" >
            <Title >{title}</Title>
            <Text size="lg" center={false} className="max-w-[456px]">{t(text)}</Text>
            {/* btns */}
            <div className="flex gap-6">
                <Button size="md">{t(btn1)}</Button>
                <Button variant="outline1" size="md">{t(btn2)}</Button>
            </div>

        </div>
    {/* img */}
        <Floating>
            <Images src={img} alt="hero" width={488} height={482}/>
        </Floating>

    </div>
  )
}
