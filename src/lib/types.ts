// Tipe data inti untuk fitur Spin Rewards.
// Catatan: rarity & dropRate TIDAK disimpan — selalu dihitung ulang dari daftar
// hadiah (lihat lib/rarity.ts).

export type RarityTier = "common" | "rare" | "epic" | "legendary";

export interface Prize {
  id: number;
  title: string;
  /** Harga dalam Rupiah. Dasar perhitungan rarity. */
  price: number;
  /** Sisa stok. Berkurang tiap kali dimenangkan. Stok 0 = keluar dari undian. */
  stock: number;
  createdAt: number;
}

/** Hadiah + hasil perhitungan rarity (turunan, tidak disimpan). */
export interface PrizeWithRarity extends Prize {
  /** Bobot mentah = 1 / sqrt(price). Dipakai untuk weighted random. */
  weight: number;
  /** Peluang menang dalam persen (0..100), 2 desimal. Untuk tampilan. */
  dropRate: number;
  rarity: RarityTier;
}

export interface Mission {
  id: number;
  title: string;
  /** Poin yang didapat user saat misi diselesaikan. */
  point: number;
  createdAt: number;
}

/** Catatan satu kemenangan saat spin. */
export interface WinRecord {
  id: string;
  prizeId: number;
  title: string;
  price: number;
  rarity: RarityTier;
  wonAt: number;
}

/** State user yang disimpan di localStorage. */
export interface UserState {
  /** Saldo poin — "mata uang" untuk spin. */
  points: number;
  /** Riwayat hadiah yang dimenangkan (terbaru di depan). */
  history: WinRecord[];
}
