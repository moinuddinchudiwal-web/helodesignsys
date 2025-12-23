"use client";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Variant = "default" | "error" | "success" | "blue";
type Size = "sm" | "md" | "lg";

interface Option {
  label: string;
  value: string;
}

interface MultiSelectFieldProps {
  label?: string;
  requiredMark?: boolean;
  placeholder?: string;
  value?: string[];
  onChange?: (values: string[]) => void;
  options: Option[];
  disabled?: boolean;
  className?: string;
  variant?: Variant;
  size?: Size;
  message?: string;
}

export function MultiSelectField({
  label,
  requiredMark,
  placeholder = "Select",
  value = [],
  onChange,
  options,
  disabled,
  className,
  variant = "default",
  size = "md",
  message,
}: MultiSelectFieldProps) {
  const firstRender = useRef(true);
  const [selected, setSelected] = useState<string[]>(value);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      setSelected(value);
    }
  }, [value]);

  const toggleValue = (val: string) => {
    const updated = selected.includes(val)
      ? selected.filter((v) => v !== val)
      : [...selected, val];
    setSelected(updated);
    onChange?.(updated);
  };

  const removeTag = (val: string) => {
    const updated = selected.filter((v) => v !== val);
    setSelected(updated);
    onChange?.(updated);
  };

  const variantColorStyles: Record<
    Variant,
    {
      border: string;
      hover: string;
      selected: string;
      text: string;
      hoverText: string;
      highlighted: string;
      highlightedText: string;
    }
  > = {
    default: {
      border: "border-border",
      hover: "hover:bg-muted",
      selected: "bg-muted",
      text: "text-foreground",
      hoverText: "hover:text-foreground",
      highlighted: "data-[highlighted]:bg-muted",
      highlightedText: "data-[highlighted]:text-foreground",
    },
    blue: {
      border: "border-blue-500",
      hover: "hover:bg-blue-50",
      selected: "bg-blue-100 text-blue-800",
      text: "text-blue-700",
      hoverText: "hover:text-blue-800",
      highlighted: "data-[highlighted]:bg-blue-50 data-[highlighted]:!bg-blue-50",
      highlightedText:
        "data-[highlighted]:text-blue-800 data-[highlighted]:!text-blue-800",
    },
    success: {
      border: "border-green-500",
      hover: "hover:bg-green-50",
      selected: "bg-green-100 text-green-800",
      text: "text-green-700",
      hoverText: "hover:text-green-800",
      highlighted: "data-[highlighted]:bg-green-50 data-[highlighted]:!bg-green-50",
      highlightedText:
        "data-[highlighted]:text-green-800 data-[highlighted]:!text-green-800",
    },
    error: {
      border: "border-red-500",
      hover: "hover:bg-red-50",
      selected: "bg-red-100 text-red-800",
      text: "text-red-700",
      hoverText: "hover:text-red-800",
      highlighted: "data-[highlighted]:bg-red-50 data-[highlighted]:!bg-red-50",
      highlightedText: "data-[highlighted]:text-red-800 data-[highlighted]:!text-red-800",
    },
  };

  const sizeStyles: Record<Size, string> = {
    sm: "min-h-9 py-1.5 px-2 text-sm",
    md: "min-h-10 py-2 px-3 text-sm",
    lg: "min-h-12 py-3 px-4 text-base",
  };

  const colors = variantColorStyles[variant];

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
          {requiredMark && <span className="text-destructive ml-1">*</span>}
        </label>
      )}

      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <div
            className={cn(
              "w-full justify-between bg-background rounded-md h-auto",
              "flex items-center gap-2 cursor-pointer border",
              sizeStyles[size],
              colors.border,
              colors.text,
              "hover:bg-transparent! active:bg-transparent",
              variant !== "default" && colors.hover,
              "focus:outline-none focus:ring-0 focus-visible:ring-0",
              disabled && "opacity-60 cursor-not-allowed",
              className
            )}
          >
            <div className="flex-1 flex flex-wrap gap-1.5 items-center">
              {selected.length > 0 ? (
                selected.map((v) => {
                  const opt = options.find((o) => o.value === v);
                  if (!opt) return null;

                  return (
                    <span
                      key={v}
                      className={cn(
                        "inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs",
                        colors.border,
                        colors.selected
                      )}
                      onClick={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <span className="truncate max-w-[150px]">{opt.label}</span>

                      {!disabled && (
                        <X
                          size={14}
                          className="cursor-pointer hover:text-destructive"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            removeTag(v);
                          }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        />
                      )}
                    </span>
                  );
                })
              ) : (
                <span className="text-muted-foreground">{placeholder}</span>
              )}
            </div>

            <ChevronDown className="w-4 h-4 opacity-60" />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="start"
          sideOffset={4}
          className={cn(
            "max-h-[300px] overflow-y-auto rounded-md border shadow-md",
            "min-w-(--radix-dropdown-menu-trigger-width)",
            "bg-popover text-popover-foreground",
            colors.border
          )}
        >
          {options.length > 0 ? (
            options.map((opt) => {
              const checked = selected.includes(opt.value);

              return (
                <DropdownMenuCheckboxItem
                  key={opt.value}
                  checked={checked}
                  onCheckedChange={() => toggleValue(opt.value)}
                  onSelect={(e) => e.preventDefault()}
                  className={cn(
                    "cursor-pointer text-sm flex items-center gap-2",
                    "pl-8 pr-3 py-2 relative",

                    colors.hover,
                    colors.hoverText,

                    colors.highlighted,
                    colors.highlightedText,

                    checked && colors.selected,
                    colors.text,

                    "focus:bg-transparent focus:ring-0 focus:outline-none"
                  )}
                >
                  {opt.label}
                </DropdownMenuCheckboxItem>
              );
            })
          ) : (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No options available
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {message && (
        <p
          className={cn(
            "flex items-center gap-1 text-xs mt-1",
            variant === "error" && "text-red-600",
            variant === "success" && "text-green-600",
            variant === "blue" && "text-blue-600"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
