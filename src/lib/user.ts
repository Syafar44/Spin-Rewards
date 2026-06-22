// State user (saldo poin + riwayat menang) di localStorage.
// Poin adalah "mata uang" untuk spin; didapat dari menyelesaikan misi.

import { createLocalStore, STORAGE_KEYS } from "./storage";
import type { UserState, WinRecord } from "./types";

const INITIAL_USER: UserState = { points: 0, history: [] };

export const userStore = createLocalStore<UserState>(
  STORAGE_KEYS.user,
  INITIAL_USER,
);

export function getUser(): UserState {
  return userStore.get();
}

/** Tambah poin (mis. saat misi diselesaikan). */
export function addPoints(amount: number): void {
  const value = Math.max(0, Math.round(amount));
  userStore.set((prev) => ({ ...prev, points: prev.points + value }));
}

/**
 * Coba kurangi poin sebanyak `amount`. Mengembalikan false (tanpa mengubah
 * apa pun) jika saldo tidak cukup.
 */
export function spendPoints(amount: number): boolean {
  const current = userStore.get();
  if (current.points < amount) return false;
  userStore.set((prev) => ({ ...prev, points: prev.points - amount }));
  return true;
}

/** Catat hadiah yang dimenangkan (terbaru di depan). */
export function addWins(records: WinRecord[]): void {
  if (records.length === 0) return;
  userStore.set((prev) => ({
    ...prev,
    history: [...records, ...prev.history],
  }));
}

/** Kosongkan riwayat menang (poin tidak diubah). */
export function clearHistory(): void {
  userStore.set((prev) => ({ ...prev, history: [] }));
}

export function resetUser(): void {
  userStore.set({ points: 0, history: [] });
}
