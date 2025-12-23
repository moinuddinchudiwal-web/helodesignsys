"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";

type Variant = "blue" | "gray" | "lightGray" | "white";

const variantStyles: Record<Variant, string> = {
  blue: "border-blue-500 focus-visible:ring-blue-500",
  gray: "border-gray-300 focus-visible:ring-gray-400",
  lightGray: "border-[#E5E7EB] bg-[#F7F7F7] focus-visible:ring-gray-300",
  white: "border-gray-300 bg-white focus-visible:ring-gray-400",
};

const disabledStyle = "opacity-50 cursor-not-allowed bg-gray-100 border-gray-200";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  variant?: Variant;
  showClear?: boolean;
}

export function SearchField({
  value,
  onChange,
  placeholder = "Search",
  disabled = false,
  variant = "gray",
  showClear = true,
}: SearchFieldProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />

      <Input
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        className={cn(
          "pl-10 pr-10 h-10",
          variantStyles[variant],
          disabled && disabledStyle
        )}
        onChange={(e) => onChange(e.target.value)}
      />

      {showClear && value && !disabled && (
        <Button
          variant="ghost"
          className="absolute right-2 top-1/2 -translate-y-1/2 size-6 p-0"
          onClick={() => onChange("")}
        >
          <X className="size-4 text-gray-400" />
        </Button>
      )}
    </div>
  );
}
