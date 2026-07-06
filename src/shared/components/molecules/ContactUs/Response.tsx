import Title from "../../atoms/Title";
import Text from "../../atoms/Text";
import Button from "../../atoms/Button";
import Line from "../../atoms/Line";
import { useTranslations } from "next-intl";
import { CheckCircle, Home, Heart } from "lucide-react";


export default function Response() {
    const t = useTranslations("contact.response");
    return (

       <div className="min-h-screen flex items-center justify-center  px-4">
  <div className="flex flex-col items-center justify-center text-center p-10 space-y-4  rounded-2xl shadow-xl max-w-lg w-full">
    <div className="flex justify-center mb-2">
      <CheckCircle className="text-green-500 w-20 h-20" />
    </div>
    <Title>{t("title")}</Title>
    <Text variant="alt">{t("description")}</Text>
    <Text>{t("subtitle")}</Text>

    <Line variant="disabled" className="w-full"/>

    <div className="bg-[#44635F] p-4 rounded-lg shadow-md flex  items-center gap-2">
        <Heart className="text-[#48A9A1]  w-6 h-6" fill="currentColor" />
       <div className="flex flex-col items-start text-left">
  <Text size="sm">{t("response_time")}</Text>
  <Text size="xs">{t("response_time_description")}</Text>
</div>
    </div>

    <Button  size="sm" tag="link" href="/" variant="primary" className="flex items-center gap-2">
      <Home  />
      {t("back_to_home")}
    </Button>
    
   

  </div>

</div>
    )
}