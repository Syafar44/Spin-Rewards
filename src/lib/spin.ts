// Logika spin: undian weighted + commit hasil ke store.
//
// Segmen roda dibuat sama besar (visual), tapi pemenang ditentukan weighted
// random pakai bobot rarity (1/sqrt(harga)) — murah sering, mahal jarang.

import { decrementStock } from "./prizes";
import { pickPrize } from "./rarity";
import { addWins } from "./user";
import type { PrizeWithRarity, WinRecord } from "./types";

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Simulasikan `count` undian TANPA mengubah store. Stok dilacak secara lokal
 * supaya undian berurutan (mis. 11x) menghormati stok yang menipis. Hasil bisa
 * lebih sedikit dari `count` kalau total stok habis di tengah jalan.
 */
export function drawResults(
  prizes: PrizeWithRarity[],
  count: number,
): WinRecord[] {
  const localStock = new Map(prizes.map((p) => [p.id, p.stock]));
  const records: WinRecord[] = [];

  for (let i = 0; i < count; i++) {
    const available = prizes.filter((p) => (localStock.get(p.id) ?? 0) > 0);
    const win = pickPrize(available);
    if (!win) break;

    localStock.set(win.id, (localStock.get(win.id) ?? 0) - 1);
    records.push({
      id: makeId(),
      prizeId: win.id,
      title: win.title,
      price: win.price,
      rarity: win.rarity,
      wonAt: Date.now(),
    });
  }

  return records;
}

/** Terapkan hasil undian ke store: kurangi stok tiap hadiah + catat riwayat. */
export function commitResults(records: WinRecord[]): void {
  for (const record of records) {
    decrementStock(record.prizeId, 1);
  }
  addWins(records);
}
