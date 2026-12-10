import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-tight",
  {
    variants: {
      variant: {
        football: "bg-football-tint text-football-ink border border-football/30",
        cricket: "bg-cricket-tint text-cricket-ink border border-cricket/30",
        urgency: "bg-urgency text-sticker-ink border border-sticker-ink/20",
        full: "bg-surface-muted text-ink-muted border border-border",
        cancelled: "bg-danger-tint text-danger border border-danger/30",
        info: "bg-surface-muted text-accent-blue border border-border",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}
