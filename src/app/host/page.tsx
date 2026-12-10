"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGames } from "@/components/games-provider";
import { KOTA_AREAS } from "@/data/seed";
import { calcPerPlayer, formatINR, toDateKey } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Sport } from "@/types/game";

export default function HostGamePage() {
  const router = useRouter();
  const { createGame } = useGames();

  const turfInputId = useId();
  const areaSelectId = useId();
  const addressInputId = useId();
  const dateInputId = useId();
  const timeInputId = useId();
  const durationSelectId = useId();
  const costInputId = useId();
  const playersInputId = useId();
  const hostInputId = useId();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1
  const [sport, setSport] = useState<Sport>("football");
  const [turfName, setTurfName] = useState("");
  const [area, setArea] = useState<string>(KOTA_AREAS[0]);
  const [addressNote, setAddressNote] = useState("");

  // Step 2
  const [dateStr, setDateStr] = useState(() => toDateKey(new Date()));
  const [timeStr, setTimeStr] = useState("19:00");
  const [durationMin, setDurationMin] = useState(60);

  // Step 3
  const [totalCost, setTotalCost] = useState(2400);
  const [playersNeeded, setPlayersNeeded] = useState(10);
  const [hostName, setHostName] = useState("Pranjal Sharma");

  const perPlayer = useMemo(
    () => calcPerPlayer(totalCost, playersNeeded),
    [totalCost, playersNeeded]
  );

  const canProceedStep1 = turfName.trim().length >= 2;
  const canProceedStep2 = Boolean(dateStr && timeStr);
  const canSubmit = totalCost >= 200 && playersNeeded >= 2 && hostName.trim().length >= 2;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const startsAt = new Date(`${dateStr}T${timeStr}:00`).toISOString();
    const created = createGame({
      sport,
      turfName,
      area,
      addressNote,
      startsAt,
      durationMin,
      totalCost,
      playersNeeded,
      hostName,
    });

    router.push(`/games/${created.id}`);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          List a turf
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Post your Kota turf booking in 3 quick steps. Players pay their split.
        </p>
      </div>

      {/* Step Indicator */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Form progress">
        {[
          { n: 1, title: "Sport & Turf" },
          { n: 2, title: "Date & Time" },
          { n: 3, title: "Cost Split" },
        ].map((item) => {
          const active = step === item.n;
          const completed = step > item.n;
          return (
            <li
              key={item.n}
              className={cn(
                "flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-xs font-bold",
                active
                  ? "border-ink bg-ink text-base"
                  : completed
                    ? "border-football/40 bg-football-tint text-football-ink"
                    : "border-border bg-surface text-ink-muted"
              )}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[11px] tabular-nums">
                {completed ? <Check className="h-3 w-3" aria-hidden="true" /> : item.n}
              </span>
              <span className="truncate">{item.title}</span>
            </li>
          );
        })}
      </ol>

      {/* Live Per-Person Price Preview */}
      <div className="flex items-center justify-between rounded-[22px] border border-border bg-surface-muted px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Live split preview
          </p>
          <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
            {formatINR(totalCost || 0)} ÷ {playersNeeded || 1} players (rounded up)
          </p>
        </div>
        <div className="text-right">
          <span className="font-display text-3xl font-extrabold tabular-nums text-ink">
            {formatINR(perPlayer)}
          </span>
          <span className="block text-[11px] font-medium text-ink-muted">
            per player
          </span>
        </div>
      </div>

      <form
        onSubmit={handlePublish}
        className="rounded-[22px] border border-border bg-surface p-5 space-y-5"
      >
        {step === 1 && (
          <div className="space-y-4">
            <fieldset>
              <legend className="text-sm font-semibold">Choose sport</legend>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {(
                  [
                    { id: "football", label: "⚽ Football" },
                    { id: "cricket", label: "🏏 Cricket" },
                  ] as const
                ).map((option) => {
                  const selected = sport === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSport(option.id)}
                      className={cn(
                        "min-h-[52px] rounded-2xl border-2 px-4 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue cursor-pointer",
                        selected
                          ? option.id === "football"
                            ? "border-sticker-ink bg-football text-sticker-ink"
                            : "border-sticker-ink bg-cricket text-sticker-ink"
                          : "border-border bg-base text-ink hover:bg-surface-muted"
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor={turfInputId} className="block text-sm font-semibold">
                Turf name
              </label>
              <input
                id={turfInputId}
                type="text"
                required
                value={turfName}
                onChange={(e) => setTurfName(e.target.value)}
                placeholder="e.g. Chambal Kickoff Arena"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              />
            </div>

            <div>
              <label htmlFor={areaSelectId} className="block text-sm font-semibold">
                Area in Kota
              </label>
              <select
                id={areaSelectId}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              >
                {KOTA_AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={addressInputId} className="block text-sm font-semibold">
                Landmark (optional)
              </label>
              <input
                id={addressInputId}
                type="text"
                value={addressNote}
                onChange={(e) => setAddressNote(e.target.value)}
                placeholder="e.g. Near Sector 2 Park"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button
                variant={
                  sport === "football" ? "stickerFootball" : "stickerCricket"
                }
                disabled={!canProceedStep1}
                onClick={() => setStep(2)}
              >
                Next: Date &amp; Time
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={dateInputId} className="block text-sm font-semibold">
                  Match date
                </label>
                <input
                  id={dateInputId}
                  type="date"
                  required
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
                />
              </div>

              <div>
                <label htmlFor={timeInputId} className="block text-sm font-semibold">
                  Start time
                </label>
                <input
                  id={timeInputId}
                  type="time"
                  required
                  value={timeStr}
                  onChange={(e) => setTimeStr(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={durationSelectId}
                className="block text-sm font-semibold"
              >
                Duration
              </label>
              <select
                id={durationSelectId}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              >
                <option value={60}>60 mins (1 hour)</option>
                <option value={90}>90 mins (1.5 hours)</option>
                <option value={120}>120 mins (2 hours)</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </Button>
              <Button
                variant={
                  sport === "football" ? "stickerFootball" : "stickerCricket"
                }
                disabled={!canProceedStep2}
                onClick={() => setStep(3)}
              >
                Next: Cost Split
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={costInputId} className="block text-sm font-semibold">
                  Total turf cost (₹)
                </label>
                <input
                  id={costInputId}
                  type="number"
                  min={200}
                  step={50}
                  required
                  value={totalCost}
                  onChange={(e) => setTotalCost(Number(e.target.value))}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
                />
              </div>

              <div>
                <label
                  htmlFor={playersInputId}
                  className="block text-sm font-semibold"
                >
                  Total players needed
                </label>
                <input
                  id={playersInputId}
                  type="number"
                  min={2}
                  max={24}
                  required
                  value={playersNeeded}
                  onChange={(e) => setPlayersNeeded(Number(e.target.value))}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
                />
              </div>
            </div>

            <div>
              <label htmlFor={hostInputId} className="block text-sm font-semibold">
                Your name (Host)
              </label>
              <input
                id={hostInputId}
                type="text"
                required
                value={hostName}
                onChange={(e) => setHostName(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </Button>
              <Button
                type="submit"
                variant={
                  sport === "football" ? "stickerFootball" : "stickerCricket"
                }
                disabled={!canSubmit}
              >
                Publish game
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
