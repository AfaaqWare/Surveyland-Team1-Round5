import { cn } from "@/lib/cn";

interface Props {
  type?: string;
  placeholder?: string;
  inputSize?: "xs" | "sm" | "md" | "lg";
  inputVariant?: "primary" | "secondary" | "error" | "success";
  className?: string;
}
export default function Input({
  type = "email",
  placeholder="",
  inputSize = "sm",
  inputVariant = "primary",
  className,
}: Props) {
  const sizeClasses = {
    xs: "px-3 py-2 ds-text-xs",
    sm: "px-3 py-2 ds-text-sm",
    md: "px-4 py-2 ds-text-base",
    lg: "px-5 py-3 ds-text-lg",
  };
  const variantClasses = {
    primary:
      "border ds-bg-form border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
    secondary:
      "border  border-gray-300 rounded-md focus:ring-2 focus:ring-gray-400 focus:border-gray-400",
    error:
      "border border-red-500 rounded-md text-red-600 placeholder-red-300 focus:ring-2 focus:ring-red-500",
    success:
      "border border-green-500 text-green-700 rounded-md placeholder-green-300 focus:ring-2 focus:ring-green-500",
  };
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={cn(
        "w-full transition-all duration-200 outline-none ds-text-diabled",
        sizeClasses[inputSize],
        variantClasses[inputVariant],
        className,
      )}
    />
  );
}
