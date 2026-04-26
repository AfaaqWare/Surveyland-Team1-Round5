import { cn } from "@/lib/cn";
interface Props {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";
variant?: "primary" | "alt" | "dark";
  variant?: "primary" | "alt" | "secondary";
  center?: boolean;
  className?: string;
}
export default function Title({
  children,
  size = "xl",
  variant = "primary",
  center = false,
  className = "p-0 capitalize font-bold",
}: Props) {
  const sizes = {
    sm: "text-base",
    md: "text-2xl",
    lg: "text-3xl",
    xl: "text-4xl",
    xxl: "text-5xl",
    xxxl: "text-6xl",
  };
  const variants = {
    primary: "ds-text-primary",
    secondary: "ds-text-secondary",
    alt: "ds-text-alt",
    dark: "text-[var(--color-text-primary)]"
  };
  return (
    <>
      <h2
        className={cn(
          sizes[size],
          variants[variant],
          center ? "text-center" : "",
          className,
        )}
      >
        {children}
      </h2>
    </>
  );
}
