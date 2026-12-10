"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Compass } from "lucide-react";
import { GameCard } from "@/components/game-card";
import { useGames } from "@/components/games-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tab = "upcoming" | "past";

export default function MyGamesPage() {
  const { games, myGameIds } = useGames();
  const [tab, setTab] = useState<Tab>("upcoming");

  const { upcoming, past } = useMemo(() => {
    const now = Date.now();
    const mine = games.filter((g) => myGameIds.includes(g.id));
    return {
      upcoming: mine
        .filter((g) => new Date(g.startsAt).getTime() >= now)
        .sort(
          (a, b) =>
            new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
        ),
      past: mine
        .filter((g) => new Date(g.startsAt).getTime() < now)
        .sort(
          (a, b) =>
            new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime()
        ),
    };
  }, [games, myGameIds]);

  const list = tab === "upcoming" ? upcoming : past;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          My games
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Games you&apos;ve joined or hosted in Kota.
        </p>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Game timeline" className="flex gap-2">
        {(
          [
            { id: "upcoming", label: `Upcoming (${upcoming.length})` },
            { id: "past", label: `Past (${past.length})` },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "min-h-[44px] rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue cursor-pointer",
                active
                  ? "border-ink bg-ink text-base"
                  : "border-border bg-surface text-ink hover:bg-surface-muted"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <section className="space-y-4">
        {list.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-border bg-surface p-8 text-center">
            <p className="font-display text-lg font-bold text-ink">
              {tab === "upcoming"
                ? "No upcoming games yet."
                : "No past games yet."}
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Browse open football and cricket slots across Kota.
            </p>
            <div className="mt-5 flex justify-center">
              <Link href="/">
                <Button variant="stickerNeutral">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Explore games
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          list.map((game) => (
            <GameCard key={game.id} game={game} isJoined />
          ))
        )}
      </section>
    </div>
  );
}
