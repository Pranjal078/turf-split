"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GameCard } from "@/components/game-card";
import { useGames } from "@/components/games-provider";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tab = "upcoming" | "past";

export default function MyGamesPage() {
  const { games, myGameIds } = useGames();
  const [tab, setTab] = useState<Tab>("upcoming");
  // Read the clock once per visit so render stays pure.
  const [now] = useState(() => Date.now());

  const { upcoming, past } = useMemo(() => {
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
  }, [games, myGameIds, now]);

  const list = tab === "upcoming" ? upcoming : past;

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight">
          My games
        </h1>
        <p className="mt-1 text-[15px] text-ink-muted">
          Games you&apos;ve joined or hosted.
        </p>
      </section>

      <SegmentedControl
        label="Game timeline"
        mode="tabs"
        options={[
          { id: "upcoming", label: `Upcoming (${upcoming.length})` },
          { id: "past", label: `Past (${past.length})` },
        ]}
        value={tab}
        onChange={setTab}
      />

      {list.length === 0 ? (
        <div className="rounded-2xl bg-surface p-8 text-center">
          <p className="text-base font-semibold">
            {tab === "upcoming" ? "No upcoming games yet" : "No past games yet"}
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Find a football or cricket game near you.
          </p>
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "mt-5")}>
            Find a game
          </Link>
        </div>
      ) : (
        <ul>
          {list.map((game) => (
            <GameCard key={game.id} game={game} isJoined showDay />
          ))}
        </ul>
      )}
    </div>
  );
}
