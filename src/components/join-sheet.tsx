"use client";

import { useEffect, useId, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calcPerPlayer,
  formatDayLabel,
  formatINR,
  formatShortTime,
  getSportTokens,
} from "@/lib/format";
import type { Game } from "@/types/game";

interface JoinSheetProps {
  game: Game | null;
  onClose: () => void;
  onConfirmJoin: (gameId: string, playerName: string) => boolean;
}

export function JoinSheet({ game, onClose, onConfirmJoin }: JoinSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameInputId = useId();
  const [playerName, setPlayerName] = useState("");
  const [joinedGameId, setJoinedGameId] = useState<string | null>(null);
  // Success only shows for the game that was just joined, so opening
  // another game starts fresh without resetting state in an effect.
  const joinedSuccess = game !== null && joinedGameId === game.id;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (game) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [game]);

  // Safari light-dismiss fallback for closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!game) return;
    const ok = onConfirmJoin(game.id, playerName);
    if (!ok) return;

    setJoinedGameId(game.id);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 65,
        spread: 65,
        origin: { y: 0.72 },
        colors:
          game.sport === "football"
            ? ["#C8F53C", "#FFFFFF"]
            : ["#FF7A2F", "#FFFFFF"],
      });
    }
  };

  if (!game) {
    return (
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={onClose}
        className="hidden"
      />
    );
  }

  const perPlayer = calcPerPlayer(game.totalCost, game.playersNeeded);
  const tokens = getSportTokens(game.sport);
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="fixed inset-0 m-0 mt-auto w-full max-w-none bg-transparent p-0 text-ink sm:m-auto sm:max-w-md sm:p-4"
    >
      <div className="sheet-panel rounded-t-3xl bg-surface p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:rounded-3xl sm:pb-5">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] text-ink-muted">
              {tokens.label} · {formatDayLabel(game.startsAt)},{" "}
              <span className="tabular-nums">{formatShortTime(game.startsAt)}</span>
            </p>
            <h1 id={titleId} className="mt-1 text-xl font-bold tracking-tight">
              {joinedSuccess ? "You're in" : game.turfName}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {joinedSuccess ? (
          <div className="mt-5 space-y-5">
            <div className="flex items-start gap-3 rounded-2xl bg-surface-muted p-4">
              <CheckCircle2
                className={`mt-0.5 h-5 w-5 shrink-0 ${tokens.inkText}`}
                aria-hidden="true"
              />
              <p className="text-sm">
                You&apos;re on the squad for {game.turfName}. Pay the host{" "}
                <span className="font-semibold tabular-nums">{formatINR(perPlayer)}</span>{" "}
                by UPI before the game.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => dialogRef.current?.close()}
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-5 space-y-5">
            <dl className="divide-y divide-border rounded-2xl bg-surface-muted px-4 text-sm tabular-nums">
              <div className="flex justify-between py-3">
                <dt className="text-ink-muted">
                  {formatINR(game.totalCost)} ÷ {game.playersNeeded} players
                </dt>
                <dd className="text-ink-muted">
                  {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
                </dd>
              </div>
              <div className="flex justify-between py-3 text-base font-semibold">
                <dt>Your share</dt>
                <dd>{formatINR(perPlayer)}</dd>
              </div>
            </dl>

            <div>
              <label htmlFor={nameInputId} className="block text-sm font-medium">
                Your name
              </label>
              <input
                id={nameInputId}
                type="text"
                required
                autoFocus
                autoComplete="name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="As your friends know you"
                className="mt-1.5 min-h-[48px] w-full rounded-xl border border-border bg-base px-3.5 text-[15px] text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
              />
            </div>

            <div className="space-y-2">
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Join · <span className="tabular-nums">{formatINR(perPlayer)}</span>
              </Button>
              <p className="text-center text-[13px] text-ink-muted">
                Pay the host by UPI after joining.
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
