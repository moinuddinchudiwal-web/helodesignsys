"use client";

import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

function Spinner({ className }: { className?: string }) {
  return (
    <svg className={cn("animate-spin h-4 w-4", className)} viewBox="0 0 24 24">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-all rounded-lg focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none cursor-pointer relative select-none",
  {
    variants: {
      variant: {
        black: "bg-black text-white hover:bg-[#111]",
        darkGray: "bg-[#333] text-white hover:bg-[#2a2a2a]",
        gray: "bg-[#666] text-white hover:bg-[#555]",
        lightGray: "bg-[#E5E5E5] text-black hover:bg-[#DADADA]",
        blue: "bg-[#0066FF] text-white hover:bg-[#0052CC]",
        red: "bg-[#FF3B30] text-white hover:bg-[#D63128]",

        blackOutline: "border border-black text-black hover:bg-black hover:text-white",
        grayOutline: "border border-[#666] text-[#444] hover:bg-[#666] hover:text-white",
        blueOutline:
          "border border-[#0066FF] text-[#0066FF] hover:bg-[#0066FF] hover:text-white",
        redOutline:
          "border border-[#FF3B30] text-[#FF3B30] hover:bg-[#FF3B30] hover:text-white",

        blueSoft: "bg-[#E6F0FF] text-[#0066FF] hover:bg-[#D8E7FF]",
        redSoft: "bg-[#FFE8E5] text-[#FF3B30] hover:bg-[#FFD8D3]",
      },

      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0",
      },

      fullWidth: {
        true: "w-full",
        false: "",
      },
    },

    defaultVariants: {
      variant: "black",
      size: "md",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loadingText?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading,
      children,
      leftIcon,
      rightIcon,
      loadingText,
      fullWidth,
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    const isIconOnly =
      size === "icon" && !children && !loadingText && !props["aria-label"];

    const spinnerColor =
      variant?.includes("Outline") || variant?.includes("Soft")
        ? "text-current"
        : "text-white";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        ref={ref}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading && isIconOnly && <Spinner className={spinnerColor} />}

        {!isIconOnly && (
          <span className="flex items-center gap-1.5">
            {!loading && leftIcon && <span className="shrink-0">{leftIcon}</span>}

            {loading ? loadingText || children : children}

            {loading && <Spinner className={spinnerColor} />}

            {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";
export { Button, buttonVariants };
