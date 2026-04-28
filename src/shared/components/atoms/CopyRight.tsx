import Text from "./Text";
import { useTranslations } from "next-intl";
export default function CopyRight(){
    const t=useTranslations();
    return(
        <Text size="xs" variant="dark">
            {t("footer.copyright")}
        </Text>

    );
}