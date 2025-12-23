"use client";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type Variant = "gray" | "blue" | "lightGray";

const trackVariants: Record<Variant, string> = {
  gray: "data-[state=checked]:bg-gray-600 bg-gray-300",
  blue: "data-[state=checked]:bg-blue-600 bg-gray-300",
  lightGray: "data-[state=checked]:bg-gray-400 bg-gray-200",
};

const knobRingVariants: Record<Variant, string> = {
  gray: "data-[state=checked]:ring-gray-400",
  blue: "data-[state=checked]:ring-blue-500",
  lightGray: "data-[state=checked]:ring-gray-300",
};

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  variant?: Variant;
  disabled?: boolean;
}

export function Toggle({
  checked,
  onChange,
  variant = "gray",
  disabled = false,
  label = "Toggle",
}: ToggleProps) {
  return (
    <label
      className={cn(
        "flex items-center gap-3 cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed select-none"
      )}
    >
      <Switch
        checked={checked}
        disabled={disabled}
        onCheckedChange={onChange}
        className={cn(
          "h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer",
          trackVariants[variant],
          "[&>span]:translate-x-1 [&>span]:data-[state=checked]:translate-x-6",
          "[&>span]:size-4 [&>span]:bg-white [&>span]:shadow",
          "[&>span]:ring-0 [&>span]:data-[state=checked]:ring-0",
          `[&>span]:${knobRingVariants[variant]}`
        )}
      />

      <span className={cn("text-sm", disabled ? "text-gray-400" : "text-gray-700")}>
        {label}
      </span>
    </label>
  );
}
