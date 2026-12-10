"use client";

import { cn } from "@/lib/utils";

interface SegmentedOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  /** "tabs" renders role=tablist for views; "toggle" renders pressed buttons for filters. */
  mode?: "tabs" | "toggle";
  className?: string;
}

/** A familiar iOS-style segmented control on a muted track. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  mode = "toggle",
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role={mode === "tabs" ? "tablist" : "group"}
      aria-label={label}
      className={cn(
        "grid gap-1 rounded-xl bg-surface-muted p-1",
        className
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            {...(mode === "tabs"
              ? { role: "tab", "aria-selected": active }
              : { "aria-pressed": active })}
            onClick={() => onChange(option.id)}
            className={cn(
              "min-h-[36px] rounded-lg px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer",
              active
                ? "bg-surface-raised font-semibold text-ink shadow-sm"
                : "font-medium text-ink-muted hover:text-ink"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
