"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface Option {
  label: string;
  value: string;
}

type Variant = "default" | "error" | "success" | "blue";
type Size = "sm" | "md" | "lg";

interface SelectFieldProps {
  label?: string;
  placeholder?: string;
  requiredMark?: boolean;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: string;
  className?: string;
  variant?: Variant;
  size?: Size;
}

export function SelectField({
  label,
  placeholder = "Select option",
  requiredMark,
  options,
  value,
  onChange,
  disabled,
  error,
  className,
  variant = "default",
  size = "md",
}: SelectFieldProps) {
  const variantClasses: Record<Variant, string> = {
    default: "border-border text-foreground",
    blue: "border-blue-400 text-blue-700",
    success: "border-green-400 text-green-700",
    error: "border-red-400 text-red-700",
  };

  const sizeClasses: Record<Size, string> = {
    sm: "h-8 text-sm px-2",
    md: "h-10 text-sm px-3",
    lg: "h-12 text-base px-4",
  };

  return (
    <div className="w-full flex flex-col gap-1">
      {/* Label */}
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
          {requiredMark && <span className="text-destructive ml-1">*</span>}
        </label>
      )}

      {/* Select */}
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          className={cn(
            "w-full rounded-md border",

            "focus:outline-none focus:ring-0 focus:ring-offset-0",
            "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",

            "focus-visible:ring-2 focus-visible:ring-offset-1",

            !error && variantClasses[variant],

            error &&
              "border-red-500 text-red-600 focus-visible:ring-red-500 focus-visible:ring-offset-red-100",

            !error && variant === "default" && "focus-visible:ring-gray-400",
            !error && variant === "blue" && "focus-visible:ring-blue-400",
            !error && variant === "success" && "focus-visible:ring-green-400",

            sizeClasses[size],
            disabled && "opacity-60 cursor-not-allowed",
            className
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent
          className={cn(
            "bg-popover text-popover-foreground border shadow-md",
            variant === "default" && "border-border",
            variant === "blue" && "border-blue-400",
            variant === "success" && "border-green-400",
            variant === "error" && "border-red-400"
          )}
        >
          {options.map((opt) => (
            <SelectItem
              key={opt.value}
              value={opt.value}
              className={cn(
                "cursor-pointer text-sm",

                "data-highlighted:bg-transparent data-highlighted:text-inherit",

                variant === "default" &&
                  "hover:bg-gray-100 data-highlighted:bg-gray-200 data-highlighted:text-foreground",

                variant === "blue" &&
                  "hover:bg-blue-100 data-highlighted:bg-blue-200 data-highlighted:text-blue-700",

                variant === "success" &&
                  "hover:bg-green-100 data-highlighted:bg-green-200 data-highlighted:text-green-700",

                variant === "error" &&
                  "hover:bg-red-100 data-highlighted:bg-red-200 data-highlighted:text-red-700"
              )}
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {error && (
        <p className="flex gap-1 text-xs font-medium text-destructive mt-1">
          {variant === "error" && <img src="/icons/info.svg" alt="info" />}
          {variant === "success" && <img src="/icons/success.svg" alt="cuccess" />}
          {error}
        </p>
      )}
    </div>
  );
}
