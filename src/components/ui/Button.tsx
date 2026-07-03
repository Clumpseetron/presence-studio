import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150",
          "disabled:opacity-40 disabled:pointer-events-none",
          "active:scale-[0.98]",
          {
            "bg-accent text-white hover:bg-accent-hover shadow-sm shadow-accent/20": variant === "primary",
            "bg-surface-3 text-text-primary hover:bg-surface-4 border border-border-subtle": variant === "secondary",
            "hover:bg-surface-3 text-text-secondary hover:text-text-primary": variant === "ghost",
            "bg-danger/15 text-danger hover:bg-danger/25": variant === "danger",
            "border border-border-default text-text-secondary hover:bg-surface-3 hover:text-text-primary": variant === "outline",
            "h-7 px-2.5 text-xs": size === "sm",
            "h-9 px-4 text-sm": size === "md",
            "h-11 px-6 text-base": size === "lg",
            "h-8 w-8 p-0": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
