import Icon from "@/shared/components/atoms/Icon";
import Text from "@/shared/components/atoms/Text";
import { Info } from "@/assets/icons/icons";
interface Props {
  value?: string;
}
export default function InfoBox({
  value = "A Preview of the data that will be exported to Excel.",
}: Props) {
  return (
    <div className="ds-bg-primary-250 py-5 px-5 rounded-md flex gap-3">
      <Icon IconComponent={Info} color="alt" />
      <Text>{value}</Text>
    </div>
  );
}
