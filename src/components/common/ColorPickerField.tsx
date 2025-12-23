"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Pipette } from "lucide-react";
import * as React from "react";

type Variant = "default" | "error" | "success" | "blue";

const variantStyles: Record<Variant, string> = {
  default: "border-input focus-visible:ring-primary",
  error: "border-red-500 focus-visible:ring-red-500",
  success: "border-green-500 focus-visible:ring-green-500",
  blue: "border-blue-500 focus-visible:ring-blue-500",
};

const messageStyles: Record<Variant, string> = {
  default: "text-muted-foreground",
  error: "text-red-600",
  success: "text-green-600",
  blue: "text-blue-600",
};

interface ColorPickerFieldProps {
  label?: string;
  variant?: Variant;
  message?: string;
  disabled?: boolean;
}

export function ColorPickerField({
  label = "Label",
  variant = "default",
  message,
  disabled = false,
}: ColorPickerFieldProps) {
  const [color, setColor] = React.useState("#000000");

  const hiddenPickerRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="px-1">{label}</Label>

      <div className="relative flex gap-2">
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2 size-4 rounded-sm border"
          style={{ backgroundColor: color }}
        />

        <Input
          value={color}
          readOnly
          disabled={disabled}
          className={cn(
            "bg-background pl-10 pr-10 cursor-pointer",
            variantStyles[variant],
            disabled && "opacity-50 cursor-not-allowed"
          )}
          onClick={() => hiddenPickerRef.current?.click()}
        />

        <Button
          type="button"
          variant="ghost"
          disabled={disabled}
          className="absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0"
          onClick={() => hiddenPickerRef.current?.click()}
        >
          <Pipette className="size-4" />
        </Button>

        <div
          className="absolute left-52 top-1/2 -translate-y-1/2 size-8 cursor-pointer"
          onClick={() => hiddenPickerRef.current?.click()}
        />

        <input
          ref={hiddenPickerRef}
          type="color"
          value={color}
          className="absolute left-52 mt-3 ml-2 top-1/2 -translate-y-1/2 opacity-0 w-8 h-8 cursor-pointer"
          onChange={(e) => setColor(e.target.value)}
        />
      </div>

      {message && <p className={cn("px-1 text-xs", messageStyles[variant])}>{message}</p>}
    </div>
  );
}
