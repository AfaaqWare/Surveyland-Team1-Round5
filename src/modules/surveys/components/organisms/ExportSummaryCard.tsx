import ExportStat from "../atoms/ExportStat";

interface Props {
  totalResponses: number;
  totalQuestions: number;
  totalShowing?: number | string;
}

export default function ExportSummaryCard({
  totalResponses,
  totalQuestions,
  totalShowing = "",
}: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ">
      <ExportStat label="Responses: " value={totalResponses} variant="gray" />

      <ExportStat label="Questions: " value={totalQuestions} variant="orange" />

      <ExportStat
        label={`Showing rows:`}
        value={totalShowing}
        variant="green"
      />
    </div>
  );
}
