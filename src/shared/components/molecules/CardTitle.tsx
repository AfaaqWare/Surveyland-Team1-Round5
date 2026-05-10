import TextHighlight from "../atoms/TextHighlight";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { useTranslations } from "next-intl";
interface Props{
title:string,
titlehighlight:string,
text:string
}

export default function CardTitle({title,titlehighlight,text}:Props){
    const t=useTranslations();
    return(
        <div className="w-full flex justify-between mt-5 mb-2">
            <div className="flex gap-1">
                <Title size="md" variant="dark">
                   {t(`${title}`)}
                </Title>
                <TextHighlight className="text-2xl">
                     {t(`${titlehighlight}`)}
                </TextHighlight>
            </div>
            <Text size="lg" variant="dark">
                 {t(`${text}`)}
            </Text>

        </div>

    );
}