import Text from "@/shared/components/atoms/Text";
import Link from "next/link";

interface ActionCardProps {
  label: string;
  icon: React.ElementType;
  bgClass: string;
  iconClass: string;
  href: string;
}
export default function ActionCard({
  label,
  icon: Icon,
  bgClass,
  iconClass,
  href,
}: ActionCardProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-shadow min-w-36 ${bgClass}`}>
      <Icon size={24} className={`shrink-0 ${iconClass}`} />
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
