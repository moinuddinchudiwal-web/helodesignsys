import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  message?: string;
  requiredMark?: boolean;
  variant?: "default" | "error" | "success" | "blue";
}

export function TextField({
  label,
  message,
  requiredMark,
  variant = "default",
  disabled,
  id,
  className,
  ...props
}: TextFieldProps) {
  const inputId = id ?? props.name;
  const messageId = message ? `${inputId}-message` : undefined;

  const variants = {
    default: "border-border focus-visible:ring-ring",
    blue: "border-blue-400 text-blue-700 focus-visible:ring-blue-500",
    success: "border-green-400 text-green-700 focus-visible:ring-green-500",
    error: "border-red-400 text-red-700 focus-visible:ring-red-500",
  };

  const labelColor = {
    default: "text-foreground",
    blue: "text-blue-700",
    success: "text-green-700",
    error: "text-red-700",
  };

  const messageColor = {
    default: "text-muted-foreground",
    blue: "text-blue-600",
    success: "text-green-600",
    error: "text-red-600",
  };

  return (
    <div
      className={cn(
        "w-full flex flex-col gap-1",
        disabled && "opacity-60 cursor-not-allowed"
      )}
    >
      {/* Label */}
      {label && (
        <label htmlFor={inputId} className={cn("text-sm font-medium")}>
          {label}
          {requiredMark && <span className="text-destructive ml-1">*</span>}
        </label>
      )}

      {/* Input */}
      <Input
        id={inputId}
        disabled={disabled}
        aria-invalid={variant === "error"}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "h-9 rounded-md placeholder:text-muted-foreground",
          disabled && "cursor-not-allowed bg-muted",
          variants[variant],
          className
        )}
        {...props}
      />

      {/* Message */}
      {message && !disabled && (
        <p
          id={messageId}
          className={cn(
            "text-xs font-medium flex items-center gap-1",
            messageColor[variant]
          )}
        >
          {message && variant === "error" && <img src="/icons/info.svg" alt="info" />}
          {message && variant === "success" && (
            <img src="/icons/success.svg" alt="cuccess" />
          )}
          {message}
        </p>
      )}
    </div>
  );
}
