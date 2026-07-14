import BoxesAboutHeading from "@/shared/components/molecules/BoxesAboutHeading";
import CardData from "@/shared/components/molecules/CardData";
import CardTitle from "@/shared/components/molecules/CardTitle";
import { useTranslations } from "next-intl";
import { leadershipCardData } from "../utils/data";

export default function LeadershipCards() {
  const t = useTranslations();
  return (
    <div className="ds-container">
      <div className="mt-16 ">
        <BoxesAboutHeading
          title={t("aboutPage.LeadershipCard.title")}
          titlehighlight={t("aboutPage.LeadershipCard.texthighlight")}
          text=""
          center={true}
        />
      </div>

      <div className="mt-18">
        <CardTitle
          title={t("aboutPage.LeadershipCard.box.title")}
          titlehighlight={t("aboutPage.LeadershipCard.box.subtitle")}
          text={t("aboutPage.LeadershipCard.box.text")}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {leadershipCardData.map((leader) => (
          <CardData
            key={leader.id}
            titleKey={leader.titleKey}
            textKey={leader.textKey}
            img={leader.img}
            alt={leader.alt}
          />
        ))}
      </div>
    </div>
  );
}
