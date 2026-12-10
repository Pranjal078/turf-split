"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Share2,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JoinSheet } from "@/components/join-sheet";
import { SlotMeter } from "@/components/slot-meter";
import { useGames } from "@/components/games-provider";
import {
  buildWhatsAppShareUrl,
  calcPerPlayer,
  formatDayLabel,
  formatINR,
  formatTimeRange,
  getGameState,
  getSportTokens,
} from "@/lib/format";
import { cn } from "@/lib/utils";

export default function GameDetailPage() {
  const params = useParams<{ id: string }>();
  const { games, myGameIds, joinGame } = useGames();
  const [joinOpen, setJoinOpen] = useState(false);

  const game = useMemo(
    () => games.find((g) => g.id === params.id),
    [games, params.id]
  );

  if (!game) {
    return (
      <div className="rounded-[22px] border border-border bg-surface p-8 text-center">
        <h1 className="font-display text-xl font-extrabold">Game not found</h1>
        <p className="mt-1 text-sm text-ink-muted">
          This turf slot may have been removed.
        </p>
        <div className="mt-5">
          <Link href="/">
            <Button variant="stickerNeutral">Back to games</Button>
          </Link>
        </div>
      </div>
    );
  }

  const state = getGameState(game);
  const tokens = getSportTokens(game.sport);
  const perPlayer = calcPerPlayer(game.totalCost, game.playersNeeded);
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);
  const isJoined = myGameIds.includes(game.id);
  const shareUrl = buildWhatsAppShareUrl(
    game,
    typeof window !== "undefined" ? window.location.origin : "https://turfsplit.in"
  );

  return (
    <div className="space-y-5">
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All Kota games
      </Link>

      {/* Main Game Header Card */}
      <section className="overflow-hidden rounded-[22px] border border-border bg-surface">
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-5 py-3",
            tokens.tintBg
          )}
        >
          <Badge variant={game.sport}>
            <span aria-hidden="true">{tokens.emoji}</span>
            {tokens.label}
          </Badge>

          {state === "almost_full" && (
            <Badge variant="urgency">
              Only {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
            </Badge>
          )}
          {state === "full" && <Badge variant="full">Full squad</Badge>}
          {state === "cancelled" && <Badge variant="cancelled">Cancelled</Badge>}
        </div>

        <div className="p-5 space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {game.turfName}
              </h1>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
                <MapPin className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                {game.addressNote}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface-muted px-4 py-3 text-left sm:text-right">
              <div className="font-display text-3xl font-extrabold leading-none tabular-nums">
                {formatINR(perPlayer)}
              </div>
              <div className="mt-1 text-xs font-medium text-ink-muted">
                per player · {formatINR(game.totalCost)} total
              </div>
            </div>
          </div>

          <div className="grid gap-3 rounded-2xl border border-border bg-base p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm">
              <Calendar className="h-4 w-4 text-accent-blue" aria-hidden="true" />
              <span className="font-semibold">
                {formatDayLabel(game.startsAt)}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm tabular-nums">
              <Clock className="h-4 w-4 text-accent-blue" aria-hidden="true" />
              <span className="font-semibold">
                {formatTimeRange(game.startsAt, game.durationMin)}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <UserCheck className="h-4 w-4 text-accent-blue" aria-hidden="true" />
              <span>
                Hosted by <strong className="font-semibold">{game.hostName}</strong>
              </span>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col gap-3 sm:flex-row">
            {state === "open" || state === "almost_full" ? (
              isJoined ? (
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  disabled
                >
                  You&apos;re in this squad
                </Button>
              ) : (
                <Button
                  variant={
                    game.sport === "football"
                      ? "stickerFootball"
                      : "stickerCricket"
                  }
                  size="lg"
                  className="flex-1"
                  onClick={() => setJoinOpen(true)}
                >
                  Join game · {formatINR(perPlayer)}
                </Button>
              )
            ) : (
              <Button variant="outline" size="lg" className="flex-1" disabled>
                {state === "full" ? "Squad full" : "Match cancelled"}
              </Button>
            )}

            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-ink bg-surface px-5 text-sm font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-transform hover:bg-surface-muted active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share to WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Squad Roster */}
      <section className="rounded-[22px] border border-border bg-surface p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold tracking-tight">
            Squad ({game.players.length}/{game.playersNeeded})
          </h2>
          <span className="text-xs font-semibold text-ink-muted tabular-nums">
            {spotsLeft === 0 ? "Full" : `${spotsLeft} spots open`}
          </span>
        </div>

        <SlotMeter
          sport={game.sport}
          filled={game.players.length}
          total={game.playersNeeded}
          cancelled={state === "cancelled"}
        />

        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {game.players.map((player) => (
            <li
              key={player.id}
              className="flex items-center gap-3 rounded-2xl border border-border bg-base px-3.5 py-2.5"
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sticker-ink text-xs font-extrabold text-sticker-ink",
                  tokens.accentBg
                )}
              >
                {player.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{player.name}</p>
                {player.isHost && (
                  <p className="text-[11px] font-medium text-ink-muted">Host</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <JoinSheet
        game={joinOpen ? game : null}
        onClose={() => setJoinOpen(false)}
        onConfirmJoin={joinGame}
      />
    </div>
  );
}
