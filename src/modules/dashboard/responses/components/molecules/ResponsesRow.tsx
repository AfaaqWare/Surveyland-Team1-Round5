import Image from "next/image";
import { avatar } from "@/assets/images/images";
import { Eye } from "@/assets/icons/icons";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";
import Link from "next/link";
interface ResponseRowProps {
  index: number;
  response: {
    id: string;
    surveyId: string;
    respondentName: string;
    respondentEmail: string;
    answers: Record<string, string>;
    submittedAt: string;
  };
}
export default function ResponsesRow({ response, index }: ResponseRowProps) {
  const t = useTranslations("dashboard.ResponsesTable");
  const formattedSubmittedAtDate = response.submittedAt
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      })
        .format(new Date(response.submittedAt))
    : "";
  return (
    <tr className="ds-bg shadow-sm align-middle">
      <td className="px-2 md:px-4 py-3 md:py-4 text-center">{index}</td>

      <td className="px-4 py-5 rounded-l-xl">
        <div className="flex items-center gap-3">
          <Image
            src={avatar}
            alt={response.respondentName}
            width={48}
            height={48}
            className="h-10 w-10 rounded-full object-cover border border-gray-100"
          />

          <Text className="font-semibold ds-text-primary">
            {response.respondentName}
          </Text>
        </div>
      </td>
      <td className="px-4 py-4 text-center">{response.respondentEmail}</td>
      <td className="px-4 py-4 text-center">
        <span className="ds-text-alt bg-sky-200 ds-border-sm rounded-md p-1">
          {response.surveyId}
        </span>
      </td>
      <td className="px-4 py-4 text-center">
        <span className="ds-text-alt bg-sky-200 ds-border-sm rounded-md p-1 whitespace-nowrap">
          {t("answers")} {Object.keys(response.answers).length}
        </span>
      </td>
      <td className="px-4 py-4 text-center">{formattedSubmittedAtDate}</td>
      <td className="px-4 py-4 text-center">
        <Link href={`/dashboard/responses/${response.id}/responseDetails`}>
          <Button
            variant="white"
            size="sm"
            className="ds-border-gray ds-text-secondary hover:bg-gray-300"
          >
            <span>
            <Eye className="w-5 h-5" />
            </span>
          </Button>
        </Link>
      </td>
    </tr>
  );
}
