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
      className={`flex items-center gap-4 px-5 py-5 rounded-2xl transition-shadow ${bgClass}`}>
      <Icon size={28} className={`shrink-0 ${iconClass}`} />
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
