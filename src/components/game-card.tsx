"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SlotMeter } from "@/components/slot-meter";
import {
  calcPerPlayer,
  formatDayLabel,
  formatDuration,
  formatINR,
  formatTimeParts,
  getGameState,
  getSportTokens,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Game } from "@/types/game";

interface GameCardProps {
  game: Game;
  isJoined?: boolean;
  /** Show the day above the time (for lists that span several days). */
  showDay?: boolean;
  onQuickJoin?: (game: Game) => void;
}

/** One game as a row: time, turf and fill on the left, price and Join on the right. */
export function GameCard({
  game,
  isJoined = false,
  showDay = false,
  onQuickJoin,
}: GameCardProps) {
  const state = getGameState(game);
  const tokens = getSportTokens(game.sport);
  const perPlayer = calcPerPlayer(game.totalCost, game.playersNeeded);
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);
  const { time, period } = formatTimeParts(game.startsAt);
  const inactive = state === "full" || state === "cancelled";

  const statusText =
    state === "cancelled"
      ? "Cancelled"
      : state === "full"
        ? `${game.players.length} of ${game.playersNeeded} joined`
        : `${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left`;

  return (
    <li className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-4">
      <span
        className={cn(
          "flex flex-col gap-0.5 tabular-nums",
          inactive && "text-ink-muted"
        )}
      >
        {showDay && (
          <span className="text-xs text-ink-muted">
            {formatDayLabel(game.startsAt).split(",")[0]}
          </span>
        )}
        <span className="text-base font-semibold">{time}</span>
        <span className="text-xs text-ink-muted">{period}</span>
      </span>

      <span className="flex min-w-0 flex-col gap-1">
        <Link
          href={`/games/${game.id}`}
          className={cn(
            "truncate rounded text-base font-semibold hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            inactive ? "text-ink-muted" : "text-ink"
          )}
        >
          {game.turfName}
        </Link>
        <span className="truncate text-[13px] text-ink-muted">
          {tokens.label} · {game.area} · {formatDuration(game.durationMin)}
        </span>
        <span className="mt-1 flex items-center gap-2">
          <SlotMeter
            sport={game.sport}
            filled={game.players.length}
            total={game.playersNeeded}
            cancelled={state === "cancelled"}
            size="sm"
            className="w-14 shrink-0"
          />
          <span
            className={cn(
              "text-xs tabular-nums",
              inactive ? "text-ink-muted" : "text-ink"
            )}
          >
            {statusText}
          </span>
        </span>
      </span>

      <span className="flex flex-col items-end gap-2">
        <span
          className={cn(
            "text-base font-semibold tabular-nums",
            inactive && "text-ink-muted"
          )}
        >
          {formatINR(perPlayer)}
        </span>
        {state === "cancelled" ? (
          <Badge variant="cancelled" className="min-h-[36px] px-3">
            Cancelled
          </Badge>
        ) : isJoined ? (
          <Link
            href={`/games/${game.id}`}
            className="inline-flex min-h-[36px] items-center rounded-full bg-football-tint px-4 text-sm font-semibold text-football-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Joined
          </Link>
        ) : state === "full" ? (
          <Badge variant="full" className="min-h-[36px] px-3">
            Full
          </Badge>
        ) : onQuickJoin ? (
          <button
            type="button"
            onClick={() => onQuickJoin(game)}
            aria-label={`Join ${game.turfName} for ${formatINR(perPlayer)}`}
            className="inline-flex min-h-[36px] items-center rounded-full border border-football-ink px-4 text-sm font-semibold text-football-ink transition-colors hover:bg-football hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
          >
            Join
          </button>
        ) : (
          <Link
            href={`/games/${game.id}`}
            className="inline-flex min-h-[36px] items-center rounded-full border border-border px-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            View
          </Link>
        )}
      </span>
    </li>
  );
}
