import type { Game, GameState, Sport } from "@/types/game";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format an integer or number in Indian Rupee grouping (e.g. ₹2,400). */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

/** Per-person share rounded up to the nearest rupee. */
export function calcPerPlayer(totalCost: number, playersNeeded: number): number {
  if (playersNeeded <= 0) return 0;
  return Math.ceil(totalCost / playersNeeded);
}

/** Derive the display state of a game from its capacity and cancellation flag. */
export function getGameState(game: Game): GameState {
  if (game.cancelled) return "cancelled";
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);
  if (spotsLeft === 0) return "full";
  if (spotsLeft <= 2) return "almost_full";
  return "open";
}

/** Return the local YYYY-MM-DD key for a Date or ISO timestamp. */
export function toDateKey(input: Date | string): string {
  const d = typeof input === "string" ? new Date(input) : input;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Generate Today, Tomorrow, and the next 6 days (8 chips total: Today..+7). */
export function getDateStripOptions(): Array<{
  key: string;
  label: string;
  sublabel: string;
  dayNumber: string;
}> {
  const now = new Date();
  const options: Array<{
    key: string;
    label: string;
    sublabel: string;
    dayNumber: string;
  }> = [];

  for (let i = 0; i < 8; i++) {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i);
    const key = toDateKey(d);
    const dayNum = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    const weekday = d.toLocaleDateString("en-IN", { weekday: "short" });

    let label = weekday;
    if (i === 0) label = "Today";
    else if (i === 1) label = "Tomorrow";

    options.push({
      key,
      label,
      sublabel: dayNum,
      dayNumber: String(d.getDate()),
    });
  }

  return options;
}

/** Format game start time (e.g. "7:00 AM") and end time. */
export function formatTimeRange(startsAt: string, durationMin: number): string {
  const start = new Date(startsAt);
  const end = new Date(start.getTime() + durationMin * 60_000);
  const opts: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };
  return `${start.toLocaleTimeString("en-IN", opts)} – ${end.toLocaleTimeString("en-IN", opts)}`;
}

/** Format short start time for cards (e.g. "6:30 AM"). */
export function formatShortTime(startsAt: string): string {
  return new Date(startsAt).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

/** Split a start time into "7:00" and "PM" for the two-line time column. */
export function formatTimeParts(startsAt: string): { time: string; period: string } {
  const d = new Date(startsAt);
  const hours = d.getHours();
  const period = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return { time: `${h12}:${minutes}`, period };
}

/** Format a duration in minutes as "60 min" or "2 hr". */
export function formatDuration(durationMin: number): string {
  if (durationMin >= 120 && durationMin % 60 === 0) return `${durationMin / 60} hr`;
  return `${durationMin} min`;
}

/** Google Maps search link for a turf. */
export function buildMapsUrl(turfName: string, area: string): string {
  const query = `${turfName}, ${area}, Kota, Rajasthan`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Format human-friendly date label (e.g. "Today, 29 Nov" or "Sun, 30 Nov"). */
export function formatDayLabel(startsAt: string): string {
  const targetKey = toDateKey(startsAt);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const datePart = new Date(startsAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

  if (targetKey === toDateKey(today)) return `Today, ${datePart}`;
  if (targetKey === toDateKey(tomorrow)) return `Tomorrow, ${datePart}`;

  const weekday = new Date(startsAt).toLocaleDateString("en-IN", { weekday: "short" });
  return `${weekday}, ${datePart}`;
}

/** Build a WhatsApp share URL with game details. */
export function buildWhatsAppShareUrl(game: Game, appOrigin: string): string {
  const perPlayer = calcPerPlayer(game.totalCost, game.playersNeeded);
  const spotsLeft = Math.max(0, game.playersNeeded - game.players.length);
  const sportLabel = game.sport === "football" ? "Football" : "Cricket";
  const text = [
    `Join my ${sportLabel} game on Turf Split!`,
    `${game.turfName} (${game.area}, Kota)`,
    `${formatDayLabel(game.startsAt)} · ${formatShortTime(game.startsAt)}`,
    `${formatINR(perPlayer)}/player · ${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left`,
    `${appOrigin}/games/${game.id}`,
  ].join("\n");

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** Map sport to semantic Tailwind token classes. */
export function getSportTokens(sport: Sport) {
  if (sport === "football") {
    return {
      label: "Football",
      accentBg: "bg-football",
      tintBg: "bg-football-tint",
      inkText: "text-football-ink",
      border: "border-football",
    };
  }
  return {
    label: "Cricket",
    accentBg: "bg-cricket",
    tintBg: "bg-cricket-tint",
    inkText: "text-cricket-ink",
    border: "border-cricket",
  };
}
