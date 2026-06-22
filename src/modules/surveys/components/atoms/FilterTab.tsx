import Button from "@/shared/components/atoms/Button";

interface FilterTabProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}
export default function FilterTab({
  label,
  isActive,
  onClick,
}: FilterTabProps) {
  return (
    <Button
      variant={isActive ? "outline1" : "secondary"}
      size="sm"
      center={false}
      onClick={onClick}>
      {label}
    </Button>
  );
}
