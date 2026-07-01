import { ExportRow } from "@/modules/surveys/api/exportApi";

interface Props {
  rows: ExportRow[];
}

export default function ExportResponsesTable({ rows }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border ds-border">
      <table className="min-w-[900px] w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap ">
              ID
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              Name
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              Email
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              Q1 your Experience
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              Q2 Location
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              Q3 Recommend?
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              Submitted At
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => {
            const answers = Object.values(row.answers);

            return (
              <tr key={row.id} className="bg-gray-100">
                <td className="align-top px-5 py-4 text-xs">{index + 1}</td>
                <td className="align-top px-5 py-4 text-xs">
                  {row.respondentName}
                </td>
                <td className="align-top px-5 py-4 text-xs">
                  {row.respondentEmail}
                </td>
                <td className="align-top px-5 py-4 text-xs">
                  {answers[0] ?? "-"}
                </td>
                <td className="align-top px-5 py-4 text-xs">
                  {answers[1] ?? "-"}
                </td>
                <td className="align-top px-5 py-4 text-xs">
                  {answers[2] ?? "-"}
                </td>
                <td className="align-top px-5 py-4 text-xs">
                  {new Date(row.submittedAt).toLocaleDateString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
