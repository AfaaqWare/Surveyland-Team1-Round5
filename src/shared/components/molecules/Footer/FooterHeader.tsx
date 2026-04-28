import Button from "../../atoms/Button";
import Input from "../../atoms/Input";
import Text from "../../atoms/Text";
import TextHighlight from "../../atoms/TextHighlight";
import { useTranslations } from "next-intl";

export default function FooterHeader(){
    const t=useTranslations();
    return(
        <div className="w-300 h-18 flex flex-row justify-between items-center">
            <div className="w-65 h-18 flex flex-col gap-3">
                <div dir="ltr" className="w-65 h-6 flex">
                    <TextHighlight className="ds-text-xl">
                        Survey
                    </TextHighlight>
                    <Text size="xl" variant="dark" center={false}>
                        Land
                    </Text>
                </div>
                <Text size="xs" variant="secondary" center={false} className="w-65 h-9">
                    {t("footer.footerheader.description")}
                </Text>
            </div>
            <div className="w-90 h-10 flex flex-row">
                <Input type="email" placeholder={t("footer.footerheader.inputtitle")} inputSize="xs" inputVariant="primary" className="w-full h-10 py-2.5 ps-2.5 rounded-s-2 rounded-e-none"/>
                <Button variant="primary" size="sm" className="w-18 h-10 rounded-s-none rounded-e-lg px-4 py-2.5">
                    {t("footer.footerheader.button")}
                </Button>
            </div>

        </div>

    );
}