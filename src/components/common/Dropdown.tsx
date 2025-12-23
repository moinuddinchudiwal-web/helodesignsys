"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  options: DropdownOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function Dropdown({
  options,
  placeholder = "Select option",
  disabled,
  className,
  value,
  onChange,
}: DropdownProps) {
  const [selected, setSelected] = useState(value || "");

  const handleSelect = (val: string) => {
    setSelected(val);
    onChange?.(val);
  };

  const active = options.find((opt) => opt.value === selected);

  return (
    <DropdownMenu>
      {/* Trigger */}
      <DropdownMenuTrigger asChild>
        <button
          disabled={disabled}
          className={cn(
            "flex items-center justify-between w-48 px-3 py-2 rounded-md border bg-background text-sm",
            "text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
        >
          <span className="truncate">{active ? active.label : placeholder}</span>
          <ChevronDown className="w-4 h-4 opacity-60" />
        </button>
      </DropdownMenuTrigger>

      {/* Dropdown Content */}
      <DropdownMenuContent
        align="start"
        sideOffset={4}
        className="w-(--radix-dropdown-menu-trigger-width) bg-popover border border-border rounded-md shadow-md"
      >
        {options.map((opt) => (
          <DropdownMenuItem
            key={opt.value}
            className={cn(
              "px-3 py-2 text-sm cursor-pointer rounded-sm",
              "hover:bg-muted hover:text-foreground",
              selected === opt.value ? "bg-muted" : ""
            )}
            onSelect={() => handleSelect(opt.value)}
          >
            {opt.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
