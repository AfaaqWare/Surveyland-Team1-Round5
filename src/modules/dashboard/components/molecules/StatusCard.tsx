import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface StatCardProps {
  label: string;
  value: number;
  subtitle: string;
  icon: React.ElementType;
  iconBgColor: string;
  iconColor: string;
}
export default function StatusCard({
  label,
  value,
  subtitle,
  icon: Icon,
  iconBgColor,
  iconColor,
}: StatCardProps) {
  return (
    <div className="flex items-center gap-4 p-4 ds-bg rounded-2xl shadow-2xs hover:shadow-sm cursor-pointer">
      <div
        className="p-3 rounded-2xl shrink-0"
        style={{ backgroundColor: iconBgColor }}>
        <Icon size={28} style={{ color: iconColor }} />
      </div>
      <div className="flex flex-col gap-1">
        <Text size="sm" variant="secondary" center={false}>
          {label}
        </Text>
        <Title size="sm" variant="dark" className="font-semibold">
          {value}
        </Title>
        <Text size="xs" variant="secondary" center={false}>
          {subtitle}
        </Text>
      </div>
    </div>
  );
}
