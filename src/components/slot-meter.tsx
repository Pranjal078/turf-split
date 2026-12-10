"use client";

import { getSportTokens } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Sport } from "@/types/game";

interface SlotMeterProps {
  sport: Sport;
  filled: number;
  total: number;
  cancelled?: boolean;
  /** Bar thickness: "sm" for feed rows, "md" for the game page. */
  size?: "sm" | "md";
  className?: string;
}

/** A plain progress bar of joined players against players needed. */
export function SlotMeter({
  sport,
  filled,
  total,
  cancelled = false,
  size = "md",
  className,
}: SlotMeterProps) {
  const tokens = getSportTokens(sport);
  const pct = total > 0 ? Math.min(100, Math.round((filled / total) * 100)) : 0;
  const full = filled >= total;

  return (
    <span
      role="img"
      aria-label={
        cancelled ? "Game cancelled" : `${filled} of ${total} spots filled`
      }
      className={cn(
        "block overflow-hidden rounded-full bg-border",
        size === "sm" ? "h-1" : "h-1.5",
        className
      )}
    >
      <span
        className={cn(
          "bar-fill block h-full rounded-full",
          cancelled || full ? "bg-ink-muted/50" : tokens.accentBg
        )}
        style={{ width: `${cancelled ? 0 : pct}%` }}
      />
    </span>
  );
}
