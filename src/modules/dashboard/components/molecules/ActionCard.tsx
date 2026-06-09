import Text from "@/shared/components/atoms/Text";
import Link from "next/link";

interface ActionCardProps {
  label: string;
  icon: React.ElementType;
  iconbgColor: string;
  iconColor: string;
  href: string;
}
export default function ActionCard({
  label,
  icon: Icon,
  iconbgColor,
  iconColor,
  href
}: ActionCardProps) {
return (
  <Link
    href={href}
    className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:shadow-sm transition-shadow min-w-36"
    style={{ backgroundColor: iconbgColor }}>
    <Icon size={24} style={{ color: iconColor }} className="shrink-0" />
    <Text
      size="sm"
      variant="dark"
      center={false}
      className="font-semibold whitespace-nowrap">
      {label}
    </Text>
  </Link>
);
}
