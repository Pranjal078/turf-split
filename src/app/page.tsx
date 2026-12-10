"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GameCard } from "@/components/game-card";
import { JoinSheet } from "@/components/join-sheet";
import { useGames } from "@/components/games-provider";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { buttonVariants } from "@/components/ui/button";
import { getDateStripOptions, toDateKey } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Sport } from "@/types/game";

type SportFilter = "all" | Sport;

const SPORT_OPTIONS = [
  { id: "all", label: "All" },
  { id: "football", label: "Football" },
  { id: "cricket", label: "Cricket" },
] as const;

export default function HomePage() {
  const { games, myGameIds, joinGame } = useGames();
  const dateOptions = useMemo(() => getDateStripOptions(), []);

  const [sportFilter, setSportFilter] = useState<SportFilter>("all");
  const [selectedDateKey, setSelectedDateKey] = useState<string>(
    dateOptions[0]?.key ?? toDateKey(new Date())
  );
  const [activeJoinGameId, setActiveJoinGameId] = useState<string | null>(null);

  const activeJoinGame = useMemo(
    () => games.find((g) => g.id === activeJoinGameId) ?? null,
    [games, activeJoinGameId]
  );

  const filteredGames = useMemo(() => {
    return games
      .filter((game) => {
        if (sportFilter !== "all" && game.sport !== sportFilter) return false;
        return toDateKey(game.startsAt) === selectedDateKey;
      })
      .sort(
        (a, b) =>
          new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
      );
  }, [games, sportFilter, selectedDateKey]);

  const selectedDateLabel =
    dateOptions.find((d) => d.key === selectedDateKey)?.label ?? "Today";

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight">
          Games near you
        </h1>
        <p className="mt-1 text-[15px] text-ink-muted">
          Join a game and split the turf cost.
        </p>
      </section>

      <SegmentedControl
        label="Filter by sport"
        options={SPORT_OPTIONS}
        value={sportFilter}
        onChange={setSportFilter}
      />

      <section aria-label="Filter by date">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
          {dateOptions.map((d) => {
            const active = d.key === selectedDateKey;
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={active}
                aria-label={`${d.label}, ${d.sublabel}`}
                onClick={() => setSelectedDateKey(d.key)}
                className={cn(
                  "flex min-h-[56px] min-w-[64px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer",
                  active
                    ? "bg-ink text-base"
                    : "border border-border text-ink hover:bg-surface-muted"
                )}
              >
                <span
                  className={cn(
                    "text-xs",
                    active ? "font-medium" : "text-ink-muted"
                  )}
                >
                  {d.label}
                </span>
                <span className="text-[17px] font-semibold tabular-nums">
                  {d.dayNumber}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="games-heading">
        <div className="flex items-baseline justify-between">
          <h2 id="games-heading" className="text-[15px] font-semibold">
            {selectedDateLabel}
          </h2>
          <span className="text-[13px] text-ink-muted tabular-nums">
            {filteredGames.length} {filteredGames.length === 1 ? "game" : "games"}
          </span>
        </div>

        {filteredGames.length === 0 ? (
          <div className="mt-3 rounded-2xl bg-surface p-8 text-center">
            <p className="text-base font-semibold">
              No games {selectedDateLabel.toLowerCase()} yet
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Booked a turf? Post it and split the cost with players.
            </p>
            <Link
              href="/host"
              className={cn(buttonVariants({ variant: "outline" }), "mt-5")}
            >
              List a turf
            </Link>
          </div>
        ) : (
          <ul className="mt-1">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isJoined={myGameIds.includes(game.id)}
                onQuickJoin={(g) => setActiveJoinGameId(g.id)}
              />
            ))}
          </ul>
        )}
      </section>

      <JoinSheet
        game={activeJoinGame}
        onClose={() => setActiveJoinGameId(null)}
        onConfirmJoin={joinGame}
      />
    </div>
  );
}
