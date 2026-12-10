"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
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
  const [hostName, setHostName] = useState("");

  const perPlayer = useMemo(
    () => calcPerPlayer(totalCost, playersNeeded),
    [totalCost, playersNeeded]
  );

  const canProceedStep1 = turfName.trim().length >= 2;
  const canProceedStep2 = Boolean(dateStr && timeStr);
  const STEP_TITLES = ["Sport and turf", "Date and time", "Cost split"] as const;
  const fieldClass =
    "mt-1.5 min-h-[48px] w-full rounded-xl border border-border bg-surface px-3.5 text-[15px] text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus";
  const labelClass = "block text-sm font-medium";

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
      <section>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight">
          List a turf
        </h1>
        <p className="mt-1 text-[15px] text-ink-muted">
          Post your booking and split the cost with players.
        </p>
      </section>

      <div className="space-y-2">
        <p className="text-[13px] text-ink-muted">
          Step {step} of 3 · <span className="font-medium text-ink">{STEP_TITLES[step - 1]}</span>
        </p>
        <ol className="grid grid-cols-3 gap-1.5" aria-label="Form progress">
          {[1, 2, 3].map((n) => (
            <li
              key={n}
              aria-current={n === step ? "step" : undefined}
              className={cn(
                "h-1 rounded-full",
                n <= step ? "bg-football" : "bg-border"
              )}
            >
              <span className="sr-only">
                Step {n}: {STEP_TITLES[n - 1]}
                {n < step ? " (done)" : ""}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={handlePublish} className="space-y-5">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <span className={labelClass} id="sport-label">
                Sport
              </span>
              <SegmentedControl
                label="Sport"
                options={[
                  { id: "football", label: "Football" },
                  { id: "cricket", label: "Cricket" },
                ]}
                value={sport}
                onChange={setSport}
                className="mt-1.5"
              />
            </div>

            <div>
              <label htmlFor={turfInputId} className={labelClass}>
                Turf name
              </label>
              <input
                id={turfInputId}
                type="text"
                required
                value={turfName}
                onChange={(e) => setTurfName(e.target.value)}
                placeholder="e.g. Chambal Kickoff Arena"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor={areaSelectId} className={labelClass}>
                Area in Kota
              </label>
              <select
                id={areaSelectId}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className={fieldClass}
              >
                {KOTA_AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={addressInputId} className={labelClass}>
                Landmark <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <input
                id={addressInputId}
                type="text"
                value={addressNote}
                onChange={(e) => setAddressNote(e.target.value)}
                placeholder="e.g. Near Sector 2 Park"
                className={fieldClass}
              />
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!canProceedStep1}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={dateInputId} className={labelClass}>
                  Date
                </label>
                <input
                  id={dateInputId}
                  type="date"
                  required
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className={cn(fieldClass, "tabular-nums")}
                />
              </div>

              <div>
                <label htmlFor={timeInputId} className={labelClass}>
                  Start time
                </label>
                <input
                  id={timeInputId}
                  type="time"
                  required
                  value={timeStr}
                  onChange={(e) => setTimeStr(e.target.value)}
                  className={cn(fieldClass, "tabular-nums")}
                />
              </div>
            </div>

            <div>
              <label htmlFor={durationSelectId} className={labelClass}>
                Duration
              </label>
              <select
                id={durationSelectId}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className={fieldClass}
              >
                <option value={60}>60 min</option>
                <option value={90}>90 min</option>
                <option value={120}>2 hours</option>
              </select>
            </div>

            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                disabled={!canProceedStep2}
                onClick={() => setStep(3)}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor={costInputId} className={labelClass}>
                  Total turf cost (₹)
                </label>
                <input
                  id={costInputId}
                  type="number"
                  inputMode="numeric"
                  min={200}
                  step={50}
                  required
                  value={totalCost}
                  onChange={(e) => setTotalCost(Number(e.target.value))}
                  className={cn(fieldClass, "tabular-nums")}
                />
              </div>

              <div>
                <label htmlFor={playersInputId} className={labelClass}>
                  Players needed
                </label>
                <input
                  id={playersInputId}
                  type="number"
                  inputMode="numeric"
                  min={2}
                  max={24}
                  required
                  value={playersNeeded}
                  onChange={(e) => setPlayersNeeded(Number(e.target.value))}
                  className={cn(fieldClass, "tabular-nums")}
                />
              </div>
            </div>

            <div
              aria-live="polite"
              className="flex items-baseline justify-between rounded-2xl bg-surface px-4 py-3.5 tabular-nums"
            >
              <span className="text-sm text-ink-muted">
                {formatINR(totalCost || 0)} ÷ {playersNeeded || 1} players
              </span>
              <span className="text-base font-semibold">
                {formatINR(perPlayer)} each
              </span>
            </div>

            <div>
              <label htmlFor={hostInputId} className={labelClass}>
                Your name
              </label>
              <input
                id={hostInputId}
                type="text"
                required
                autoComplete="name"
                value={hostName}
                onChange={(e) => setHostName(e.target.value)}
                placeholder="Shown to players as the host"
                className={fieldClass}
              />
            </div>

            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button type="submit" variant="primary" size="lg" disabled={!canSubmit}>
                Post game
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
