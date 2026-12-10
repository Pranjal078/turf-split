"use client";

import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SlotMeter } from "@/components/slot-meter";
import {
  calcPerPlayer,
  formatDayLabel,
  formatINR,
  formatShortTime,
  getGameState,
  getSportTokens,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Game } from "@/types/game";

interface GameCardProps {
  game: Game;
  isJoined?: boolean;
  onQuickJoin?: (game: Game) => void;
}

export function GameCard({ game, isJoined = false, onQuickJoin }: GameCardProps) {
  const state = getGameState(game);
  const tokens = getSportTokens(game.sport);
  const perPlayer = calcPerPlayer(game.totalCost, game.playersNeeded);
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[22px] border border-border bg-surface transition-shadow hover:shadow-md",
        state === "cancelled" && "opacity-75"
      )}
    >
      {/* Sport-coded tinted card header */}
      <div
        className={cn(
          "flex items-center justify-between gap-2 border-b border-border/60 px-4 py-2.5",
          tokens.tintBg
        )}
      >
        <div className="flex items-center gap-2">
          <Badge variant={game.sport}>
            <span aria-hidden="true">{tokens.emoji}</span>
            {tokens.label}
          </Badge>
          {isJoined && state !== "cancelled" && (
            <Badge variant="info">Joined</Badge>
          )}
        </div>

        {state === "almost_full" && (
          <Badge variant="urgency">
            Only {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
          </Badge>
        )}
        {state === "full" && <Badge variant="full">Full</Badge>}
        {state === "cancelled" && <Badge variant="cancelled">Cancelled</Badge>}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <Link
              href={`/games/${game.id}`}
              className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
            >
              <h2 className="font-display text-lg font-extrabold tracking-tight text-ink group-hover:underline">
                {game.turfName}
              </h2>
            </Link>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
                {game.area}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDayLabel(game.startsAt)} · {formatShortTime(game.startsAt)}
              </span>
            </div>
          </div>

          {/* Per-player price: largest element on the card */}
          <div className="shrink-0 text-right">
            <div className="font-display text-2xl font-extrabold leading-none tracking-tight tabular-nums text-ink">
              {formatINR(perPlayer)}
            </div>
            <div className="mt-1 text-[11px] font-medium text-ink-muted">
              per player
            </div>
          </div>
        </div>

        <div className="mt-4">
          <SlotMeter
            sport={game.sport}
            filled={game.players.length}
            total={game.playersNeeded}
            cancelled={state === "cancelled"}
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <Link
            href={`/games/${game.id}`}
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-accent-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
          >
            View details
          </Link>

          {state === "open" || state === "almost_full" ? (
            isJoined ? (
              <Link
                href={`/games/${game.id}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface-muted px-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              >
                You&apos;re in
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => onQuickJoin?.(game)}
                className={cn(
                  "inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-sticker-ink px-5 text-sm font-bold text-sticker-ink shadow-[3px_3px_0_0_var(--color-sticker-ink)] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_var(--color-sticker-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue cursor-pointer",
                  tokens.accentBg
                )}
              >
                Join · {formatINR(perPlayer)}
              </button>
            )
          ) : (
            <span className="inline-flex min-h-[44px] items-center rounded-full bg-surface-muted px-4 text-xs font-semibold text-ink-muted">
              {state === "full" ? "Squad full" : "Match cancelled"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
