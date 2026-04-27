import { cn } from "@/lib/cn";
interface Props {
  width?: "sm" | "md" | "lg" | "full";
  variant?: "secondary" | "disabled" | "dark";
  className?: string;
}
export default function Line({
  width = "md",
  variant = "secondary",
  className,
}: Props) {
  const variants = {
    secondary: "ds-text-secondary ",
    disabled: "ds-text-disabled",
    dark: "text-[var(--color-text-primary)]",
  };
  const widths = {
    sm: "w-200",
    md: "w-300",
    lg: "w-400",
    full: "w-full",
  };
  return <hr className={cn(variants[variant], widths[width], className)} />;
}
