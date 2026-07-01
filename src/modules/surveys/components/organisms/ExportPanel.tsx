import ExportSettingsItem from "../molecules/ExportSettingsItem";
import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import InputForm from "@/shared/components/atoms/Input";
import InfoBox from "../molecules/InfoBox";
interface Props {
  includeName: boolean;
  includeEmail: boolean;
  includeDate: boolean;
  includeAnswers: boolean;

  fileName: string;
  onToggleName: () => void;
  onToggleEmail: () => void;
  onToggleDate: () => void;
  onToggleAnswers: () => void;
  onFileNameChange: (value: string) => void;
  onExport: () => void;
}

export default function ExportSettingsPanel(props: Props) {
  return (
    <div className="rounded-2xl border ds-border p-5 ds-bg">
      <Title className="font-semibold text-lg mb-4">Export Settings</Title>
      <Text size="md">Select data to include in the Excel file </Text>
      <ExportSettingsItem
        title="Include Name"
        checked={props.includeName}
        onChange={props.onToggleName}
      />

      <ExportSettingsItem
        title="Include Email"
        checked={props.includeEmail}
        onChange={props.onToggleEmail}
      />

      <ExportSettingsItem
        title="Include Submission Date"
        checked={props.includeDate}
        onChange={props.onToggleDate}
      />
      <ExportSettingsItem
        title="Include Answers"
        checked={props.includeAnswers}
        onChange={props.onToggleAnswers}
      />
      <div className="my-4">
        <Text className="mb-1">File Name</Text>
        <InputForm
          value={props.fileName}
          onChange={(e) => props.onFileNameChange(e.target.value)}
        />
      </div>
      <InfoBox value="The file be exported in Excel format (.Xlsx)" />
      <Button onClick={props.onExport} className="w-full mt-6 ">
        Export Excel
      </Button>
    </div>
  );
}
