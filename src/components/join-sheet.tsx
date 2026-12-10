"use client";

import { useEffect, useId, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calcPerPlayer,
  formatDayLabel,
  formatINR,
  formatShortTime,
  getSportTokens,
} from "@/lib/format";
import { cn } from "@/lib/utils";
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
  const [playerName, setPlayerName] = useState("Pranjal Sharma");
  const [joinedSuccess, setJoinedSuccess] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (game) {
      setJoinedSuccess(false);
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

    setJoinedSuccess(true);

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
            ? ["#19D36B", "#FFC93C", "#3D7BFF"]
            : ["#FF7A1A", "#FFC93C", "#3D7BFF"],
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
      <div className="sheet-panel rounded-t-[24px] border border-border bg-surface p-5 shadow-xl sm:rounded-[24px]">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-border sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold",
                tokens.tintBg,
                tokens.inkText
              )}
            >
              <span aria-hidden="true">{tokens.emoji}</span>
              {tokens.label}
            </span>
            <h1
              id={titleId}
              className="mt-2 font-display text-xl font-extrabold tracking-tight"
            >
              {joinedSuccess ? "Spot confirmed!" : `Join ${game.turfName}`}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close join sheet"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-surface-muted text-ink hover:bg-border/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {joinedSuccess ? (
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl border border-football/40 bg-football-tint p-4 text-football-ink">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <div className="text-sm font-medium">
                You&apos;re in for{" "}
                <strong className="font-bold">{game.turfName}</strong> on{" "}
                {formatDayLabel(game.startsAt)} at{" "}
                {formatShortTime(game.startsAt)}.
              </div>
            </div>

            <Button
              variant={
                game.sport === "football" ? "stickerFootball" : "stickerCricket"
              }
              size="lg"
              className="w-full"
              onClick={() => dialogRef.current?.close()}
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-4 space-y-4">
            <div className="rounded-2xl border border-border bg-surface-muted p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <MapPin className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                  {game.area}, Kota
                </span>
                <span className="tabular-nums font-semibold">
                  {formatShortTime(game.startsAt)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-2">
                <span className="text-sm text-ink-muted">
                  Your split ({formatINR(game.totalCost)} ÷ {game.playersNeeded})
                </span>
                <span className="font-display text-2xl font-extrabold tabular-nums">
                  {formatINR(perPlayer)}
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left · Mock
                UPI checkout (Phase 1)
              </p>
            </div>

            <div>
              <label
                htmlFor={nameInputId}
                className="block text-sm font-semibold text-ink"
              >
                Your name on the squad list
              </label>
              <input
                id={nameInputId}
                type="text"
                required
                autoFocus
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="e.g. Pranjal Sharma"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-base px-3.5 text-sm text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
              />
            </div>

            <Button
              type="submit"
              variant={
                game.sport === "football" ? "stickerFootball" : "stickerCricket"
              }
              size="lg"
              className="w-full"
            >
              Pay {formatINR(perPlayer)} &amp; Join
            </Button>
          </form>
        )}
      </div>
    </dialog>
  );
}
