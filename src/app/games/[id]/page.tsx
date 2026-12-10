"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Share2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { JoinSheet } from "@/components/join-sheet";
import { SlotMeter } from "@/components/slot-meter";
import { useGames } from "@/components/games-provider";
import {
  buildMapsUrl,
  buildWhatsAppShareUrl,
  calcPerPlayer,
  formatDayLabel,
  formatDuration,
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
      <div className="rounded-2xl bg-surface p-8 text-center">
        <h1 className="text-xl font-bold">Game not found</h1>
        <p className="mt-1 text-sm text-ink-muted">
          This turf slot may have been removed.
        </p>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "mt-5")}>
          Back to games
        </Link>
      </div>
    );
  }

  const state = getGameState(game);
  const tokens = getSportTokens(game.sport);
  const perPlayer = calcPerPlayer(game.totalCost, game.playersNeeded);
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);
  const isJoined = myGameIds.includes(game.id);
  const canJoin = (state === "open" || state === "almost_full") && !isJoined;
  const shareUrl = buildWhatsAppShareUrl(
    game,
    typeof window !== "undefined" ? window.location.origin : "https://turfsplit.in"
  );
  const host = game.players.find((p) => p.isHost);
  const location = game.addressNote
    ? `${game.addressNote}, ${game.area}`
    : game.area;

  return (
    <div className="space-y-5">
      <div className="-mx-2 -mt-2 flex items-center justify-between">
        <Link
          href="/"
          aria-label="Back to games"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <ArrowLeft className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        <span className="text-[15px] font-semibold">Game details</span>
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Share2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      <section className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <Badge variant={game.sport}>
            {tokens.label} · {formatDuration(game.durationMin)}
          </Badge>
          {isJoined && state !== "cancelled" && <Badge variant="info">You&apos;re in</Badge>}
          {state === "cancelled" && <Badge variant="cancelled">Cancelled</Badge>}
        </div>
        <h1 className="text-[26px] font-bold leading-tight tracking-tight">
          {game.turfName}
        </h1>
        <p className="text-sm text-ink-muted">Hosted by {game.hostName}</p>
      </section>

      <section aria-label="Game info" className="divide-y divide-border rounded-2xl bg-surface">
        <div className="grid grid-cols-[20px_minmax(0,1fr)] gap-3 px-4 py-3.5">
          <Calendar className="mt-0.5 h-5 w-5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          <div>
            <p className="text-[15px] font-medium">{formatDayLabel(game.startsAt)}</p>
            <p className="text-[13px] text-ink-muted tabular-nums">
              {formatTimeRange(game.startsAt, game.durationMin)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-[20px_minmax(0,1fr)] gap-3 px-4 py-3.5">
          <MapPin className="mt-0.5 h-5 w-5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          <div>
            <p className="text-[15px] font-medium">{location}</p>
            <a
              href={buildMapsUrl(game.turfName, game.area)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[32px] items-center text-[13px] font-medium text-football-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Open in Maps
            </a>
          </div>
        </div>

        <div className="grid grid-cols-[20px_minmax(0,1fr)] gap-3 px-4 py-3.5">
          <Users className="mt-0.5 h-5 w-5 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          <div className="min-w-0 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[15px] font-medium tabular-nums">
                {game.players.length} of {game.playersNeeded} players
              </p>
              <p
                className={cn(
                  "text-[13px] font-semibold tabular-nums",
                  state === "cancelled" || spotsLeft === 0
                    ? "text-ink-muted"
                    : tokens.inkText
                )}
              >
                {state === "cancelled"
                  ? "Cancelled"
                  : spotsLeft === 0
                    ? "Full"
                    : `${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left`}
              </p>
            </div>
            <SlotMeter
              sport={game.sport}
              filled={game.players.length}
              total={game.playersNeeded}
              cancelled={state === "cancelled"}
            />
            {game.players.length > 0 && (
              <p className="text-[13px] leading-relaxed text-ink-muted">
                {game.players
                  .map((p) => p.name.split(" ")[0] + (p === host ? " (host)" : ""))
                  .join(", ")}
              </p>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="split-heading" className="space-y-2.5">
        <h2 id="split-heading" className="text-[15px] font-semibold">
          Cost split
        </h2>
        <dl className="divide-y divide-border rounded-2xl bg-surface px-4 text-[15px] tabular-nums">
          <div className="flex justify-between py-3">
            <dt className="text-ink-muted">Turf booking</dt>
            <dd>{formatINR(game.totalCost)}</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="text-ink-muted">Players</dt>
            <dd>{game.playersNeeded}</dd>
          </div>
          <div className="flex justify-between py-3 text-base font-semibold">
            <dt>Your share</dt>
            <dd>{formatINR(perPlayer)}</dd>
          </div>
        </dl>
        <p className="text-[13px] text-ink-muted">
          You pay the host by UPI after you join.
        </p>
      </section>

      {/* Sticky join bar: sits above the mobile tab bar, at the bottom of the page on desktop */}
      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom)+0.75rem)] z-20 -mx-5 border-t border-border bg-base px-5 py-3 sm:bottom-4 sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xl font-bold tabular-nums">{formatINR(perPlayer)}</span>
            <span className="text-xs text-ink-muted">per player</span>
          </div>
          {canJoin ? (
            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              onClick={() => setJoinOpen(true)}
            >
              Join game
            </Button>
          ) : (
            <Button variant="outline" size="lg" className="flex-1" disabled>
              {isJoined && state !== "cancelled"
                ? "You're in"
                : state === "full"
                  ? "Squad full"
                  : "Match cancelled"}
            </Button>
          )}
        </div>
      </div>

      <JoinSheet
        game={joinOpen ? game : null}
        onClose={() => setJoinOpen(false)}
        onConfirmJoin={joinGame}
      />
    </div>
  );
}
