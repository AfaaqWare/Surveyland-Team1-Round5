import Image, { StaticImageData } from "next/image";
import Title from "@/components/atoms/Title";
import Text from "@/components/atoms/Text";
import Button from "../atoms/Button";
import { education1 } from "@/assets/images/images";
import { Poppins } from "next/font/google";
import { useTranslations } from "next-intl";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});

export default function LeadershipCard({
  data,
}: {
  data: { id: number; image: StaticImageData; title: string; text: string };
}) {
  const t = useTranslations();
  return (
    <article className="ds-bg w-fit ds-py-5xl px-4 ds-rounded-2xl ds-shadow-md flex flex-col gap-6 mb-10">
      <Image
        src={data.image}
        alt="Leadership"
        width={280}
        height={254}
        className="ds-rounded-lg"
      />
      <div className="flex flex-col gap-4">
        <Title
          className={`text-lg! font-semibold ds-text-alt text-center ${poppins.className}`}
        >
          {t(data.title)}
        </Title>
        <Text className={`text-base ${poppins.className}`}>{t(data.text)}</Text>
      </div>
      <Button
        tag="link"
        href="/about"
        className="ds-btn-fixed-width py-2 ds-rounded-xl font-bold text-base"
      >
        {t("HomePage.joinTeam")}
      </Button>
    </article>
  );
}
