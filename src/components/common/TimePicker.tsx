"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Clock } from "lucide-react";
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

const hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
const minutes = ["00", "05", "10", "15", "20", "25", "30", "35", "40", "45", "50", "55"];
const periods = ["AM", "PM"];

function formatTime(h: string, m: string, p: string) {
  return `${h}:${m} ${p}`;
}

interface TimePickerProps {
  label?: string;
  variant?: Variant;
  message?: string;
}

export function TimePicker({
  label = "Label",
  variant = "default",
  message,
}: TimePickerProps) {
  const [open, setOpen] = React.useState(false);

  const [hour, setHour] = React.useState("01");
  const [minute, setMinute] = React.useState("00");
  const [period, setPeriod] = React.useState("AM");

  const timeValue = formatTime(hour, minute, period);

  return (
    <div className="flex flex-col gap-1.5">
      {/* Label */}
      <Label className="px-1">{label}</Label>

      <div className="relative flex gap-2">
        {/* Input */}
        <Input
          readOnly
          value={timeValue}
          placeholder="Select"
          className={cn("bg-background pr-10", variantStyles[variant])}
          onClick={() => setOpen(true)}
        />

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0"
            >
              <Clock
                className="size-4 transition-colors"
                stroke={
                  variant === "error"
                    ? "#ef4444"
                    : variant === "success"
                    ? "#22c55e"
                    : variant === "blue"
                    ? "#3b82f6"
                    : "currentColor"
                }
              />
            </Button>
          </PopoverTrigger>

          {/* Popover Content */}
          <PopoverContent
            align="end"
            alignOffset={-8}
            sideOffset={10}
            className="w-[260px] p-4"
          >
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              {/* HOURS */}
              <div className="flex flex-col gap-1 h-56 overflow-y-auto no-scrollbar">
                {hours.map((h) => (
                  <button
                    key={h}
                    className={cn(
                      "rounded-full py-2 transition",
                      h === hour ? "bg-blue-500 text-white font-semibold" : "text-black"
                    )}
                    onClick={() => setHour(h)}
                  >
                    {h}
                  </button>
                ))}
              </div>

              {/* MINUTES */}
              <div className="flex flex-col gap-1 h-56 overflow-y-auto no-scrollbar">
                {minutes.map((m) => (
                  <button
                    key={m}
                    className={cn(
                      "rounded-full py-2 transition",
                      m === minute ? "bg-blue-500 text-white font-semibold" : "text-black"
                    )}
                    onClick={() => setMinute(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* AM / PM */}
              <div className="flex flex-col gap-1 h-56 overflow-y-auto no-scrollbar">
                {periods.map((p) => (
                  <button
                    key={p}
                    className={cn(
                      "rounded-full py-2 transition",
                      p === period ? "bg-blue-500 text-white font-semibold" : "text-black"
                    )}
                    onClick={() => setPeriod(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Message + Icons */}
      {message && (
        <div className="flex items-center gap-1 px-1 text-xs">
          {variant === "error" && <img src="/icons/info.svg" className="size-3" />}
          {variant === "success" && <img src="/icons/success.svg" className="size-3" />}
          <p className={messageStyles[variant]}>{message}</p>
        </div>
      )}
    </div>
  );
}
