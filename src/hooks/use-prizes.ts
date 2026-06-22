"use client";

import { useSyncExternalStore } from "react";

import {
  addPrize,
  deletePrize,
  prizesStore,
  updatePrize,
  type PrizeInput,
} from "@/lib/prizes";
import { calculateRarities } from "@/lib/rarity";
import type { Prize, PrizeWithRarity, RarityTier } from "@/lib/types";

export interface UsePrizesResult {
  /** Semua hadiah (termasuk stok 0), terbaru di depan. */
  prizes: Prize[];
  /** Hanya hadiah tersedia, dengan rarity & dropRate. */
  withRarity: PrizeWithRarity[];
  /** Lookup rarity per id (hadiah habis tidak ada di map ini). */
  rarityById: Map<number, PrizeWithRarity>;
  add: (input: PrizeInput) => void;
  update: (id: number, input: PrizeInput) => void;
  remove: (id: number) => void;
}

export function usePrizes(): UsePrizesResult {
  const prizes = useSyncExternalStore(
    prizesStore.subscribe,
    prizesStore.getSnapshot,
    prizesStore.getServerSnapshot,
  );

  const withRarity = calculateRarities(prizes);
  const rarityById = new Map<number, PrizeWithRarity>(
    withRarity.map((p) => [p.id, p]),
  );

  const sorted = [...prizes].sort((a, b) => b.createdAt - a.createdAt);

  return {
    prizes: sorted,
    withRarity,
    rarityById,
    add: addPrize,
    update: updatePrize,
    remove: deletePrize,
  };
}

/** Warna badge per tier (selaras palet Baby Blue florist). */
export const RARITY_STYLE: Record<
  RarityTier,
  { label: string; className: string }
> = {
  common: {
    label: "Common",
    className: "bg-sky-100 text-sky-700 border-sky-200",
  },
  rare: {
    label: "Rare",
    className: "bg-violet-100 text-violet-700 border-violet-200",
  },
  epic: {
    label: "Epic",
    className: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200",
  },
  legendary: {
    label: "Legendary",
    className: "bg-amber-100 text-amber-700 border-amber-200",
  },
};
