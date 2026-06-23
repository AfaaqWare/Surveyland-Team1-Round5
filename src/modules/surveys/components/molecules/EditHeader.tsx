import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";


export default function EditHeader(){
    const t=useTranslations();
    return(
        <div className="flex flex-col gap-3">
           <Title size="md" variant="primary" >
            {t("dashboard.editSurvey.edit")}
           </Title>
           <Text size="lg" variant="secondary" className="normal-case">
             {t("dashboard.editSurvey.canEdit")}
           </Text>
        </div>
    );
}