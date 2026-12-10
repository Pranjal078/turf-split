"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { GameCard } from "@/components/game-card";
import { JoinSheet } from "@/components/join-sheet";
import { useGames } from "@/components/games-provider";
import { Button } from "@/components/ui/button";
import { getDateStripOptions, toDateKey } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Sport } from "@/types/game";

type SportFilter = "all" | Sport;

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
    dateOptions.find((d) => d.key === selectedDateKey)?.label ?? "today";

  return (
    <div className="space-y-5">
      {/* Compact Hero / Discovery Header */}
      <section className="flex items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Morning &amp; evening games
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Pick a turf in Kota, pay your split, show up and play.
          </p>
        </div>
        <Link href="/host" className="hidden sm:inline-flex">
          <Button variant="stickerFootball" size="default">
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            List a turf
          </Button>
        </Link>
      </section>

      {/* Sport Filter Chips */}
      <section aria-label="Filter by sport" className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: "All sports" },
            { id: "football", label: "⚽ Football" },
            { id: "cricket", label: "🏏 Cricket" },
          ] as const
        ).map((chip) => {
          const active = sportFilter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSportFilter(chip.id)}
              className={cn(
                "min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue cursor-pointer",
                active
                  ? chip.id === "football"
                    ? "border-sticker-ink bg-football text-sticker-ink"
                    : chip.id === "cricket"
                      ? "border-sticker-ink bg-cricket text-sticker-ink"
                      : "border-ink bg-ink text-base"
                  : "border-border bg-surface text-ink hover:bg-surface-muted"
              )}
            >
              {chip.label}
            </button>
          );
        })}
      </section>

      {/* Horizontal Date Strip (Today, Tomorrow, next 7 days) */}
      <section aria-label="Filter by date">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {dateOptions.map((d) => {
            const active = d.key === selectedDateKey;
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDateKey(d.key)}
                className={cn(
                  "flex min-h-[54px] min-w-[82px] shrink-0 flex-col items-center justify-center rounded-2xl border px-3 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue cursor-pointer",
                  active
                    ? "border-ink bg-ink text-base"
                    : "border-border bg-surface text-ink hover:bg-surface-muted"
                )}
              >
                <span className="text-xs font-bold leading-tight">
                  {d.label}
                </span>
                <span
                  className={cn(
                    "mt-0.5 text-[11px] tabular-nums",
                    active ? "text-base/80" : "text-ink-muted"
                  )}
                >
                  {d.sublabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Game Cards Feed */}
      <section aria-label="Available games" className="space-y-4">
        {filteredGames.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-border bg-surface p-8 text-center">
            <p className="font-display text-lg font-bold text-ink">
              No games {selectedDateLabel.toLowerCase()}. List a turf.
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Booked a slot in Kota? Post it in 30 seconds and split the cost.
            </p>
            <div className="mt-5 flex justify-center">
              <Link href="/host">
                <Button variant="stickerNeutral">
                  <PlusCircle className="h-4 w-4" aria-hidden="true" />
                  List a turf
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isJoined={myGameIds.includes(game.id)}
              onQuickJoin={(g) => setActiveJoinGameId(g.id)}
            />
          ))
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
