import Title from "@/shared/components/atoms/Title";
import { QUICK_ACTIONS } from "../../constants/dashboard.constants";
import ActionCard from "../molecules/ActionCard";
import { useTranslations } from "next-intl";

export default function ActionsGrid() {
  const t = useTranslations("dashboard.stats");
  return (
    <div className="w-96 items-center ds-bg p-5 rounded-2xl shadow-2xs hover:ds-shadow-sm cursor-pointer">
      <Title size="sm" variant="dark" className="font-semibold mb-5 capitalize">
        {t("overviewTitle")}
      </Title>
      <div className="grid grid-cols-2 gap-4">
        {QUICK_ACTIONS.map((action) => (
          <ActionCard
            key={action.id}
            label={action.label}
            icon={action.icon}
            iconbgColor={action.iconbgColor}
            iconColor={action.iconColor}
            href={action.href}
          />
        ))}
      </div>
    </div>
  );
}
