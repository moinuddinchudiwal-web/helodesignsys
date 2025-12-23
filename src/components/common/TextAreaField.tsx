"use client";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  message?: string;
  requiredMark?: boolean;
  variant?: "default" | "error" | "success" | "blue";
}

export function TextAreaField({
  label,
  message,
  requiredMark,
  variant = "default",
  disabled,
  id,
  maxLength,
  className,
  onChange,
  ...props
}: TextAreaFieldProps) {
  const textareaId = id ?? props.name;
  const messageId = message ? `${textareaId}-message` : undefined;

  const [value, setValue] = useState("");

  const variants = {
    default: "border-border focus-visible:ring-ring",
    blue: "border-blue-400 text-blue-700 focus-visible:ring-blue-500",
    success: "border-green-400 text-green-700 focus-visible:ring-green-500",
    error: "border-red-400 text-red-700 focus-visible:ring-red-500",
  };

  const messageColor = {
    default: "text-muted-foreground",
    blue: "text-blue-600",
    success: "text-green-600",
    error: "text-red-600",
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    onChange?.(e);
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
        <label htmlFor={textareaId} className="text-sm font-medium text-foreground">
          {label}
          {requiredMark && <span className="text-destructive ml-1">*</span>}
        </label>
      )}

      {/* Textarea */}
      <Textarea
        id={textareaId}
        disabled={disabled}
        aria-invalid={variant === "error"}
        aria-describedby={message ? messageId : undefined}
        maxLength={maxLength}
        value={value}
        onChange={handleChange}
        className={cn("resize-y", variants[variant], className)}
        {...props}
      />

      {/* BELOW AREA (Message + Counter) */}
      <div className="flex items-center justify-between">
        {/* Helper Message */}
        {message && !disabled ? (
          <p
            id={messageId}
            className={cn("flex gap-1 text-xs font-medium", messageColor[variant])}
          >
            {message && variant === "error" && <img src="/icons/info.svg" alt="info" />}
            {message && variant === "success" && (
              <img src="/icons/success.svg" alt="success" />
            )}
            {message}
          </p>
        ) : (
          <div /> // keeps spacing
        )}

        {/* Character Counter */}
        {maxLength && !disabled && (
          <p className="text-xs font-medium text-muted-foreground">
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}
