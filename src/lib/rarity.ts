// Sistem rarity dinamis berbasis harga.
//
// Rumus: bobot = 1 / (harga ^ k), dropRate = bobot / total_bobot.
// k DIKUNCI di 0.5 (mode halus) => bobot = 1 / sqrt(harga).
// Murah  -> bobot besar -> sering keluar.
// Mahal  -> bobot kecil -> jarang keluar.
//
// Hadiah dengan stok 0 dikeluarkan dari perhitungan. Tidak ada nilai dropRate
// yang disimpan — semua dihitung ulang setiap daftar hadiah berubah.

import type { Prize, PrizeWithRarity, RarityTier } from "./types";

export const RARITY_K = 0.5;

/** Tier hanyalah label tampilan (warna badge/segmen), dihitung dari dropRate. */
export function tierFromRate(rate: number): RarityTier {
  // rate dalam 0..1
  if (rate >= 0.15) return "common";
  if (rate >= 0.05) return "rare";
  if (rate >= 0.01) return "epic";
  return "legendary";
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Hitung bobot, dropRate (persen), dan tier untuk semua hadiah yang masih
 * tersedia (stok > 0 dan harga > 0). Hadiah habis tidak dikembalikan.
 */
export function calculateRarities(prizes: Prize[]): PrizeWithRarity[] {
  const available = prizes.filter((p) => p.stock > 0 && p.price > 0);

  const weights = available.map((p) => 1 / Math.pow(p.price, RARITY_K));
  const total = weights.reduce((sum, w) => sum + w, 0);

  return available.map((prize, i) => {
    const rate = total > 0 ? weights[i] / total : 0;
    return {
      ...prize,
      weight: weights[i],
      dropRate: round2(rate * 100),
      rarity: tierFromRate(rate),
    };
  });
}

/**
 * Pilih satu hadiah memakai weighted random pada bobot mentah (lebih akurat
 * dibanding memakai dropRate yang sudah dibulatkan). Mengembalikan null jika
 * tidak ada hadiah tersedia.
 */
export function pickPrize(
  prizes: PrizeWithRarity[],
  rng: () => number = Math.random,
): PrizeWithRarity | null {
  if (prizes.length === 0) return null;

  const total = prizes.reduce((sum, p) => sum + p.weight, 0);
  let threshold = rng() * total;

  for (const prize of prizes) {
    threshold -= prize.weight;
    if (threshold <= 0) return prize;
  }
  // Jaga-jaga galat pembulatan floating point.
  return prizes[prizes.length - 1];
}
