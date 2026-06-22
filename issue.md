# Issue: Setup Awal Next.js + Magic UI

**Status:** ✅ Selesai
**Tanggal:** 2026-06-20

Setup fondasi project **Spin Rewards** — scaffolding Next.js dan pemasangan
Magic UI sebagai UI library.

---

## Tech Stack

| Layer            | Pilihan                                  |
| ---------------- | ---------------------------------------- |
| Framework        | Next.js 16.2.9 (App Router, Turbopack)   |
| Bahasa           | TypeScript                               |
| Styling          | Tailwind CSS v4 (CSS-first config)       |
| UI Library       | Magic UI (via registry shadcn)           |
| Komponen dasar   | shadcn/ui (base-nova, base color neutral)|
| Animasi          | motion v12 (ex Framer Motion)            |
| Package manager  | pnpm v10                                 |
| Runtime          | Node v22                                 |

---

## Yang Sudah Dikerjakan

- [x] Scaffold project dengan `create-next-app` (TS + Tailwind v4 + ESLint + App Router + `src/`)
- [x] Set package name jadi `spin-rewards` (folder asli `Spin-Rewards` mengandung huruf kapital yang ditolak npm)
- [x] Install dependency dengan pnpm
- [x] Inisialisasi shadcn/ui (`components.json`, `cn()` util, design tokens di `globals.css`)
- [x] Tambah komponen Magic UI starter: `shimmer-button`, `number-ticker`, `sparkles-text`, `border-beam`, `confetti`
- [x] Update metadata aplikasi (title/description)
- [x] Bikin halaman demo (`src/app/page.tsx`) yang memakai semua komponen di atas
- [x] Verifikasi `pnpm build` lolos (TypeScript + static generation OK)

---

## Struktur Project

```
Spin-Rewards/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata "Spin Rewards"
│   │   ├── page.tsx            # Halaman demo (hero + kartu poin + tombol)
│   │   ├── globals.css         # Tailwind v4 + design tokens + keyframes Magic UI
│   │   └── favicon.ico
│   ├── components/
│   │   └── ui/                 # Komponen UI (shadcn + Magic UI)
│   │       ├── button.tsx
│   │       ├── shimmer-button.tsx
│   │       ├── number-ticker.tsx
│   │       ├── sparkles-text.tsx
│   │       ├── border-beam.tsx
│   │       └── confetti.tsx
│   └── lib/
│       └── utils.ts            # Helper cn() (clsx + tailwind-merge)
├── components.json             # Konfigurasi registry shadcn/Magic UI
├── next.config.ts
├── package.json
└── issue.md
```

---

## Cara Menjalankan

```bash
pnpm dev      # development server (http://localhost:3000)
pnpm build    # production build
pnpm start    # jalankan hasil build
pnpm lint     # ESLint
```

---

## Menambah Komponen Magic UI Baru

Magic UI dipasang lewat CLI shadcn dari registry resminya:

```bash
pnpm dlx shadcn@latest add "https://magicui.design/r/<nama-komponen>.json"
```

Contoh berguna untuk app spin/rewards: `marquee`, `meteors`, `rainbow-button`,
`pulsating-button`, `animated-gradient-text`, `ripple`, `bento-grid`.
File komponen masuk ke `src/components/ui/`, dependency npm + keyframes CSS
otomatis terpasang.

---

## Roadmap Bertahap

Keputusan: **misi bisa diklaim berulang**, admin di **route `/admin`**, tema
**Baby Blue "Florist"**. Data semua di **localStorage** (spin dihitung
client-side, sesuai batasan tanpa backend).

- [x] **Stage 0 — Setup** (Next.js + Magic UI + tema)
- [x] **Stage 1 — CRUD Hadiah** (`/admin/prizes`)
  - Data layer: `lib/storage.ts`, `lib/prizes.ts`, `lib/rarity.ts`, `lib/types.ts`
  - Hook reaktif `hooks/use-prizes.ts` (useSyncExternalStore + sync antar-tab)
  - UI: list kartu, form tambah/edit (dialog), hapus (konfirmasi), badge rarity
    + drop rate live, tombol "Isi Data Contoh", BorderBeam untuk legendary
- [x] **Stage 2 — CRUD Mission** + saldo poin
  - Data: `lib/missions.ts`, `lib/user.ts` (poin + riwayat), hooks `use-missions.ts` & `use-user.ts`
  - Admin `/admin/missions`: CRUD misi + seed contoh
  - User `/missions`: list misi, tombol **Selesaikan** (klaim berulang) → tambah
    poin + confetti, saldo poin live (NumberTicker) di header
- [x] **Stage 3 — UI Spinner** (halaman utama `/`)
  - Roda **SVG** segmen sama besar (warna per rarity), animasi `motion` easing
    deceleration natural, pointer + hub
  - Hasil ditentukan **weighted random** (`lib/spin.ts`) — murah sering, mahal jarang
  - **Spin 1x** (100 poin) & **Spin 11x** (1000 poin, 11 putaran berurutan)
  - Validasi poin/stok, potong poin, kurangi stok, catat riwayat, confetti +
    dialog hasil (single besar / grid untuk 11x)
- [x] **Tambahan — Riwayat Hadiah** (`/history`): daftar hadiah yang dimenangkan
  (waktu, rarity, nilai) + ringkasan total + hapus riwayat. Header navigasi
  bersama (`SiteHeader`) dipakai di semua halaman user (Beranda/Misi/Riwayat).

### Cara coba Stage 1
1. `pnpm dev` → buka `http://localhost:3000`
2. Klik **Panel Admin** → **Hadiah**
3. Klik **Isi Data Contoh** untuk lihat sistem rarity bekerja (murah = drop rate
   besar, mahal = kecil), lalu tambah/edit/hapus sesuka hati.
