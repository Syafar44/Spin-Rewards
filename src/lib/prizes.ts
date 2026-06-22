// Repository CRUD Hadiah di atas localStorage.

import { calculateRarities } from "./rarity";
import { createLocalStore, STORAGE_KEYS } from "./storage";
import type { Prize, PrizeWithRarity } from "./types";

export const prizesStore = createLocalStore<Prize[]>(STORAGE_KEYS.prizes, []);

export interface PrizeInput {
  title: string;
  price: number;
  stock: number;
}

function nextId(list: Prize[]): number {
  return list.reduce((max, p) => Math.max(max, p.id), 0) + 1;
}

export function getPrizes(): Prize[] {
  return prizesStore.get();
}

export function addPrize(input: PrizeInput): Prize {
  const prize: Prize = {
    id: nextId(prizesStore.get()),
    title: input.title.trim(),
    price: Math.max(0, Math.round(input.price)),
    stock: Math.max(0, Math.round(input.stock)),
    createdAt: Date.now(),
  };
  prizesStore.set((prev) => [...prev, prize]);
  return prize;
}

export function updatePrize(id: number, input: PrizeInput): void {
  prizesStore.set((prev) =>
    prev.map((p) =>
      p.id === id
        ? {
            ...p,
            title: input.title.trim(),
            price: Math.max(0, Math.round(input.price)),
            stock: Math.max(0, Math.round(input.stock)),
          }
        : p,
    ),
  );
}

export function deletePrize(id: number): void {
  prizesStore.set((prev) => prev.filter((p) => p.id !== id));
}

/** Kurangi stok satu hadiah sebanyak `qty` (dipakai saat menang spin). */
export function decrementStock(id: number, qty = 1): void {
  prizesStore.set((prev) =>
    prev.map((p) =>
      p.id === id ? { ...p, stock: Math.max(0, p.stock - qty) } : p,
    ),
  );
}

/** Hadiah tersedia (stok > 0) lengkap dengan rarity & dropRate. */
export function getPrizesWithRarity(): PrizeWithRarity[] {
  return calculateRarities(prizesStore.get());
}
