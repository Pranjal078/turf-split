"use client";

import { useEffect, useRef, useState } from "react";
import { getSportTokens } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Sport } from "@/types/game";

interface SlotMeterProps {
  sport: Sport;
  filled: number;
  total: number;
  cancelled?: boolean;
}

export function SlotMeter({
  sport,
  filled,
  total,
  cancelled = false,
}: SlotMeterProps) {
  const tokens = getSportTokens(sport);
  const spotsLeft = Math.max(0, total - filled);
  const prevFilledRef = useRef(filled);
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (filled > prevFilledRef.current) {
      setPoppedIndex(filled - 1);
      const timer = window.setTimeout(() => setPoppedIndex(null), 450);
      prevFilledRef.current = filled;
      return () => window.clearTimeout(timer);
    }
    prevFilledRef.current = filled;
  }, [filled]);

  const dotsCount = Math.min(total, 14);
  const ratioFilled =
    total > dotsCount ? Math.round((filled / total) * dotsCount) : filled;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div
        className="flex flex-wrap items-center gap-1.5"
        aria-label={`${filled} of ${total} spots filled`}
      >
        {Array.from({ length: dotsCount }).map((_, idx) => {
          const isFilled = idx < ratioFilled;
          const shouldPop = poppedIndex === idx;
          return (
            <span
              key={idx}
              className={cn(
                "h-3.5 w-3.5 rounded-full border transition-colors duration-200",
                cancelled
                  ? "border-border bg-surface-muted opacity-50"
                  : isFilled
                    ? tokens.dotFilled
                    : "border-border bg-surface-muted",
                shouldPop && "animate-slot-pop"
              )}
            />
          );
        })}
      </div>

      <span className="tabular-nums text-xs font-semibold text-ink-muted">
        {cancelled
          ? "Cancelled"
          : spotsLeft === 0
            ? "Full squad"
            : `${spotsLeft} needed`}
      </span>
    </div>
  );
}
