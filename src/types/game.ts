export type Sport = "football" | "cricket";

export type GameState = "open" | "almost_full" | "full" | "cancelled";

export interface PlayerSummary {
  id: string;
  name: string;
  initials: string;
  isHost?: boolean;
}

export interface Game {
  id: string;
  sport: Sport;
  turfName: string;
  area: string;
  addressNote: string;
  startsAt: string; // ISO string
  durationMin: number;
  totalCost: number;
  playersNeeded: number;
  hostName: string;
  players: PlayerSummary[];
  cancelled?: boolean;
}
