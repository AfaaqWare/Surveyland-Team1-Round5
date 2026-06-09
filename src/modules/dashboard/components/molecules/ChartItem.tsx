import Text from "@/shared/components/atoms/Text";

interface ChartItemProps {
  label: string;
  value: number;
  color: string;
}

export default function ChartItem({
  label,
  value,
  color,
}: ChartItemProps) {
  return (
    <div className="flex gap-2">
      <div
        className="h-4 w-4 rounded-full"
        style={{ backgroundColor: color }}
      />
      <Text size="sm" variant="dark" center={false} className="font-semibold mr-5">
        {label}
      </Text>
      <Text
        size="sm"
        variant="secondary"
        center={false}
        className="font-semibold">
        {value}%
      </Text>
    </div>
  );
}
