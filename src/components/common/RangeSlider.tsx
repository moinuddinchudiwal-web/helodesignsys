"use client";

import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import * as React from "react";

interface RangeSliderProps {
  label?: string;
  message?: string;
  requiredMark?: boolean;
  variant?: "blue" | "darkGray" | "lightGray";
  disabled?: boolean;
  className?: string;

  value?: number[];
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number[]) => void;
}

export function RangeSlider({
  label,
  message,
  requiredMark,
  variant = "blue",
  disabled,
  className,
  value,
  defaultValue = [20, 80],
  min = 0,
  max = 100,
  step = 1,
  onChange,
}: RangeSliderProps) {
  const id = React.useId();
  const messageId = message ? `${id}-message` : undefined;

  const variantClasses = {
    blue: `
      [&_[data-orientation='horizontal']]:bg-blue-200
      [&_[data-orientation='horizontal']>span]:bg-blue-500
      [&_[role='slider']]:bg-blue-500
      [&_[role='slider']]:border-blue-600
    `,
    darkGray: `
      [&_[data-orientation='horizontal']]:bg-gray-300
      [&_[data-orientation='horizontal']>span]:bg-gray-600
      [&_[role='slider']]:bg-gray-600
      [&_[role='slider']]:border-gray-700
    `,
    lightGray: `
      [&_[data-orientation='horizontal']]:bg-gray-200
      [&_[data-orientation='horizontal']>span]:bg-gray-400
      [&_[role='slider']]:bg-white
      [&_[role='slider']]:border-gray-300
    `,
  };

  const labelColor = {
    blue: "text-blue-700",
    darkGray: "text-gray-700",
    lightGray: "text-gray-600",
  };

  const messageColor = {
    blue: "text-blue-600",
    darkGray: "text-gray-600",
    lightGray: "text-gray-500",
  };

  return (
    <div className={cn("w-full flex flex-col gap-1", disabled && "opacity-60")}>
      {label && (
        <label htmlFor={id} className={cn("text-sm font-medium", labelColor[variant])}>
          {label}
          {requiredMark && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Slider */}
      <div className="relative w-full">
        <Slider
          id={id}
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onChange}
          min={min}
          max={max}
          step={step}
          aria-describedby={messageId}
          className={cn(
            `
            [&_[role='slider']]:h-5 
            [&_[role='slider']]:w-5 
            [&_[role='slider']]:rounded-full 
            [&_[role='slider']]:border 
            [&_[role='slider']]:shadow

            [&_[data-orientation='horizontal']]:h-2 
            [&_[data-orientation='horizontal']]:rounded-full

            [&_[data-orientation='horizontal']>span]:h-2
            [&_[data-orientation='horizontal']>span]:rounded-full
          `,
            variantClasses[variant],
            className
          )}
        />

        {value && (
          <>
            <div
              className="absolute -top-12 flex flex-col items-center"
              style={{
                left: `${(value[0] / max) * 100}%`,
                transform: "translateX(-50%)",
              }}
            >
              <div className="px-3 py-1.5 text-white bg-black rounded-md text-xs font-medium shadow-md">
                {value[0]}
              </div>
              <div className="w-0 h-0 border-l-6 border-r-6 border-t-8 border-l-transparent border-r-transparent border-t-black"></div>
            </div>

            <div
              className="absolute -top-12 flex flex-col items-center"
              style={{
                left: `${(value[1] / max) * 100}%`,
                transform: "translateX(-50%)",
              }}
            >
              <div className="px-3 py-1.5 text-white bg-black rounded-md text-xs font-medium shadow-md">
                {value[1]}
              </div>
              <div className="w-0 h-0 border-l-6 border-r-6 border-t-8 border-l-transparent border-r-transparent border-t-black"></div>
            </div>
          </>
        )}
      </div>

      {message && !disabled && (
        <p
          className={cn(
            "text-xs font-medium flex items-center gap-1",
            messageColor[variant]
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
