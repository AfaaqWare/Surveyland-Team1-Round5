import { ExportRow } from "@/modules/surveys/api/exportApi";
import Text from "@/shared/components/atoms/Text";

interface Props {
  row: ExportRow;
  index: number;
}

export default function ExportResponseCard({ row, index }: Props) {
  const answers = Object.values(row.answers);

  return (
    <div className="rounded-xl border ds-border p-4 ds-bg space-y-4">
      <div className="flex justify-between items-center">
        <Text className="font-semibold">Response #{index + 1}</Text>

        <Text size="sm">{new Date(row.submittedAt).toLocaleDateString()}</Text>
      </div>

      <div>
        <Text size="sm" className="text-gray-500">
          Name
        </Text>

        <Text>{row.respondentName}</Text>
      </div>

      <div>
        <Text size="sm" className="text-gray-500">
          Email
        </Text>

        <Text>{row.respondentEmail}</Text>
      </div>

      <div className="space-y-3">
        {answers.map((answer, i) => (
          <div key={i} className="border-t pt-2">
            <Text size="sm" className="text-gray-500">
              Question {i + 1}
            </Text>

            <Text>{answer || "-"}</Text>
          </div>
        ))}
      </div>
    </div>
  );
}
