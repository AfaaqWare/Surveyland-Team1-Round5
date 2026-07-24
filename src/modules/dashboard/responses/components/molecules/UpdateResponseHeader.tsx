import Text from "@/shared/components/atoms/Text";
import { ChevronLeft } from "@/assets/icons/icons";
import Link from "next/link";
import { useTranslations } from "next-intl";
interface Prop {
  responseId: string;
}
export default function UpdateResponseHeader({ responseId }: Prop) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center lg:gap-0">
      {/* Left Side */}
      <div className="flex flex-col gap-3">
        <Text size="lg" variant="dark" className="font-medium">
          {t("updateResponse.updateResponse")}
        </Text>
        <Text size="sm" variant="secondary" className="font-medium">
          {t("updateResponse.updateInfo")}
        </Text>
      </div>
      {/* Right Side */}
      <Link href={`/dashboard/responses/${responseId}/responseDetails`}>
        <div className="ds-border-secondary flex flex-row gap-1.5 justify-center items-center px-5 py-2.5 rounded-md">
          <ChevronLeft />
          <Text size="xs" variant="secondary" className="font-medium">
            {t("updateResponse.back")}
          </Text>
        </div>
      </Link>
    </div>
  );
}
