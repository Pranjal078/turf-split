import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue disabled:pointer-events-none disabled:opacity-50 min-h-[44px] px-5 text-sm cursor-pointer",
  {
    variants: {
      variant: {
        stickerFootball:
          "bg-football text-sticker-ink border-2 border-sticker-ink shadow-[3px_3px_0_0_var(--color-sticker-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--color-sticker-ink)] hover:brightness-105",
        stickerCricket:
          "bg-cricket text-sticker-ink border-2 border-sticker-ink shadow-[3px_3px_0_0_var(--color-sticker-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--color-sticker-ink)] hover:brightness-105",
        stickerNeutral:
          "bg-surface text-ink border-2 border-ink shadow-[3px_3px_0_0_var(--color-ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--color-ink)] hover:bg-surface-muted",
        outline:
          "bg-surface text-ink border border-border hover:bg-surface-muted",
        ghost: "text-ink hover:bg-surface-muted",
        link: "text-accent-blue underline-offset-4 hover:underline px-2 min-h-[44px]",
      },
      size: {
        default: "min-h-[44px] px-5 text-sm",
        lg: "min-h-[50px] px-6 text-base",
        sm: "min-h-[44px] px-4 text-xs",
        icon: "min-h-[44px] min-w-[44px] p-0",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
