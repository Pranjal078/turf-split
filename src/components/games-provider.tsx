"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_MY_GAME_IDS, SEED_GAMES } from "@/data/seed";
import type { Game, PlayerSummary, Sport } from "@/types/game";

interface CreateGameInput {
  sport: Sport;
  turfName: string;
  area: string;
  addressNote: string;
  startsAt: string;
  durationMin: number;
  totalCost: number;
  playersNeeded: number;
  hostName: string;
}

interface GamesContextValue {
  games: Game[];
  myGameIds: string[];
  isHydrated: boolean;
  joinGame: (gameId: string, playerName: string) => boolean;
  createGame: (input: CreateGameInput) => Game;
}

const STORAGE_KEY_GAMES = "turf-split-games-v1";
const STORAGE_KEY_MY_IDS = "turf-split-my-ids-v1";

const GamesContext = createContext<GamesContextValue | null>(null);

export function GamesProvider({ children }: { children: React.ReactNode }) {
  const [games, setGames] = useState<Game[]>(SEED_GAMES);
  const [myGameIds, setMyGameIds] = useState<string[]>(INITIAL_MY_GAME_IDS);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedGames = localStorage.getItem(STORAGE_KEY_GAMES);
      const storedMyIds = localStorage.getItem(STORAGE_KEY_MY_IDS);
      if (storedGames) {
        const parsed = JSON.parse(storedGames) as Game[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Saved games live in localStorage, which only exists after mount.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setGames(parsed);
        }
      }
      if (storedMyIds) {
        const parsedIds = JSON.parse(storedMyIds) as string[];
        if (Array.isArray(parsedIds)) {
          setMyGameIds(parsedIds);
        }
      }
    } catch {
      // Fall back to seed data if storage is blocked or invalid.
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const persist = (nextGames: Game[], nextMyIds: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY_GAMES, JSON.stringify(nextGames));
      localStorage.setItem(STORAGE_KEY_MY_IDS, JSON.stringify(nextMyIds));
    } catch {
      // Ignore storage quota errors in mock mode.
    }
  };

  const joinGame = (gameId: string, playerName: string): boolean => {
    const cleanName = playerName.trim() || "Kota Player";
    const initials = cleanName
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    let joined = false;
    const nextGames = games.map((game) => {
      if (game.id !== gameId) return game;
      if (game.cancelled || game.players.length >= game.playersNeeded) {
        return game;
      }
      const newPlayer: PlayerSummary = {
        id: `player-${Date.now()}`,
        name: cleanName,
        initials,
      };
      joined = true;
      return {
        ...game,
        players: [...game.players, newPlayer],
      };
    });

    if (!joined) return false;

    const nextMyIds = myGameIds.includes(gameId)
      ? myGameIds
      : [gameId, ...myGameIds];

    setGames(nextGames);
    setMyGameIds(nextMyIds);
    persist(nextGames, nextMyIds);
    return true;
  };

  const createGame = (input: CreateGameInput): Game => {
    const cleanHost = input.hostName.trim() || "Kota Host";
    const hostInitials = cleanHost
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const newGame: Game = {
      id: `kota-${input.sport.slice(0, 2)}-${Date.now()}`,
      sport: input.sport,
      turfName: input.turfName.trim(),
      area: input.area,
      addressNote: input.addressNote.trim() || `${input.area}, Kota`,
      startsAt: input.startsAt,
      durationMin: input.durationMin,
      totalCost: input.totalCost,
      playersNeeded: input.playersNeeded,
      hostName: cleanHost,
      players: [
        {
          id: `host-${Date.now()}`,
          name: cleanHost,
          initials: hostInitials,
          isHost: true,
        },
      ],
    };

    const nextGames = [newGame, ...games];
    const nextMyIds = [newGame.id, ...myGameIds];
    setGames(nextGames);
    setMyGameIds(nextMyIds);
    persist(nextGames, nextMyIds);
    return newGame;
  };

  return (
    <GamesContext.Provider
      value={{ games, myGameIds, isHydrated, joinGame, createGame }}
    >
      {children}
    </GamesContext.Provider>
  );
}

export function useGames() {
  const ctx = useContext(GamesContext);
  if (!ctx) {
    throw new Error("useGames must be used within a GamesProvider");
  }
  return ctx;
}
