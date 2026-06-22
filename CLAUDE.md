@AGENTS.md

oke mari mulai buat app rewards ini

oke pada projeck ini ada 3 step

crud Hadiah
crud Mission
ui Spiner

crud hadian berisikan inputan hadiah yang akan di menangkan user dengan mengspin spinner, jumlah hadiah menyesuaikan yang user inputkan,
bodynya
{
"title": "Tas",
"Price": 100000,
}

buatkan sistem rarety mengikuti perbadningan harga, semakin murah semakin kecil raretynya semakin mahal semakin tinggi raretynya, perbandingan rarety di dapat dari hasil perhitungan semua hadiah yang terdaptar

crud misson berisikan
{
"title": "Skuad 10x",
"point": 100,
}

yang mana untuk spin perlu point, point di dapat dari menyelesiakn misi, misi di buat manual juga

UI Spinner, halaman utama,
buat spinner nya berbentuk bulat lingkaran, dan berputar, animasikan sedemikian rupa dan smoot, target market adalah wanita

buat 2 button di bawahnya
1x 100 atau 11x 1000

# Project: Rewards App (Spin & Win)

## Konteks

Aku mau bangun fitur "Rewards" berbasis spin/gacha. Stack: Flutter (frontend)
Target market: wanita — jadi UI harus playful, lembut, modern (palet pastel/feminin, animasi smooth).

Project ini ada 3 bagian utama:

1. CRUD Hadiah
2. CRUD Mission
3. UI Spinner (halaman utama)

Kerjakan bertahap, jangan langsung semua. Konfirmasi dulu struktur sebelum lanjut implementasi.

---

## 1. CRUD Hadiah

Admin input hadiah yang bisa dimenangkan user lewat spin.

Model:
{
"id": 1,
"title": "Tas",
"price": 100000,
"stock": 10, // jumlah hadiah tersedia, berkurang tiap kali dimenangkan
"rarity": "epic" // DIHITUNG OTOMATIS, bukan input manual
}

### Sistem Rarity (penting, jelaskan logikanya dulu sebelum coding)

- Rarity dihitung DINAMIS dari harga relatif terhadap SEMUA hadiah terdaftar.
- Makin murah → rarity makin rendah → peluang menang makin BESAR.
- Makin mahal → rarity makin tinggi → peluang menang makin KECIL.
- Artinya bobot drop = inversely proportional terhadap harga.
- Saran: normalisasi harga ke tingkatan (mis. common / rare / epic / legendary)
  berdasarkan persentil harga dari seluruh data hadiah, lalu drop rate dihitung dari bobot terbalik.
- Tunjukkan rumus drop rate-nya dulu + contoh perhitungan dengan 3-4 data dummy
  supaya aku bisa validasi sebelum kamu implementasi.

---

## 2. CRUD Mission

Misi dibuat manual oleh admin. User menyelesaikan misi untuk dapat point.
Point dipakai sebagai "mata uang" untuk spin.

Model:
{
"id": 1,
"title": "Skuad 10x",
"point": 100 // point yang didapat user saat misi selesai
}

Jelaskan juga: gimana user "menyelesaikan" misi (manual claim / trigger event?),
dan di mana saldo point user disimpan.

---

## 3. UI Spinner (Halaman Utama)

- Spinner berbentuk lingkaran/roda yang berputar.
- Animasi harus smooth (easing/deceleration natural, jangan patah-patah).
- Tiap segmen roda = hadiah, ukuran/peluang segmen mengikuti rarity di atas.
- Desain feminin & modern (target market wanita).

### Tombol spin (di bawah roda)

- Tombol 1: "Spin 1x" → biaya 100 point → 1 hadiah.
- Tombol 2: "Spin 11x" → biaya 1000 point → 11 hadiah sekaligus (bonus 1, harusnya 1100).
- Validasi: tolak spin kalau point user kurang, atau stock hadiah habis.

---

## Yang aku butuh dari kamu

1.  Semua Endpoint simpan pada localstorage saja
2.  Jelaskan rumus rarity + contoh perhitungan.

    # Sistem Rarity Hadiah (Dynamic Price-Based Rarity)

        > Dokumen ini menjelaskan cara kerja perhitungan **rarity** dan **drop rate** hadiah
        > pada fitur Spin/Gacha. Ditulis agar mudah dipahami dan diimplementasikan langsung
        > oleh AI maupun developer. Stack: **Laravel (backend) + Flutter (frontend)**.

        ---

        ## 1. Tujuan

        Rarity hadiah **tidak diinput manual**. Rarity dihitung **otomatis** dari harga hadiah,
        relatif terhadap **semua hadiah yang terdaftar**.

        Aturan utama:

        - Hadiah **murah** → rarity **rendah** → peluang menang **BESAR** (sering keluar).
        - Hadiah **mahal** → rarity **tinggi** → peluang menang **KECIL** (jarang keluar).

        Konsekuensi penting: setiap kali admin **menambah / mengubah / menghapus** hadiah,
        semua drop rate akan **menyesuaikan ulang secara otomatis**. Tidak ada nilai drop rate
        yang disimpan permanen di database.

        ---

        ## 2. Konsep Inti

        Setiap hadiah diberi **bobot (weight)** yang berbanding terbalik dengan harganya.
        Bobot besar = makin sering keluar.

        ```
        bobot_hadiah   = 1 / (harga ^ k)
        drop_rate      = bobot_hadiah / total_semua_bobot
        ```

        `k` adalah parameter "kemiringan". Pada sistem ini nilainya **dikunci di k = 0.5**
        (mode halus / smooth), yang berarti memakai **akar kuadrat dari harga**:

        ```
        bobot_hadiah = 1 / sqrt(harga)
        ```

        Kenapa k = 0.5 dipilih:

        - Kalau k = 1 (murni 1/harga), hadiah termurah bisa mendominasi >50% spin → terasa murahan.
        - Dengan k = 0.5, distribusi lebih landai. Hadiah mahal tetap langka tapi tidak mustahil,
        hadiah murah tetap umum tapi tidak mendominasi total.

        ---

        ## 3. Langkah Perhitungan (Algoritma)

        1. Ambil semua hadiah yang **stok > 0** (hadiah habis dikeluarkan dari perhitungan).
        2. Hitung bobot tiap hadiah: `bobot = 1 / sqrt(harga)`.
        3. Jumlahkan semua bobot → `total_bobot`.
        4. Drop rate tiap hadiah = `bobot / total_bobot` (hasil 0..1, kalikan 100 untuk persen).
        5. (Opsional) Tentukan label tier (common/rare/epic/legendary) dari drop rate.

        ---

        ## 4. Contoh Perhitungan (10 Item)

        Diberikan 10 hadiah dengan harga berbeda. Semua angka di bawah memakai **k = 0.5**.

        | Hadiah     | Harga (Rp) | Bobot = 1/√harga | Drop Rate | Tier      |
        |------------|-----------:|-----------------:|----------:|-----------|
        | Sticker    |      5.000 |         0.014142 |    31.8 % | common    |
        | Pulsa      |     10.000 |         0.010000 |    22.5 % | common    |
        | Lip balm   |     25.000 |         0.006325 |    14.2 % | rare      |
        | Tumbler    |     50.000 |         0.004472 |    10.1 % | rare      |
        | Tas        |    100.000 |         0.003162 |     7.1 % | rare      |
        | Skincare   |    150.000 |         0.002582 |     5.8 % | rare      |
        | Headset    |    300.000 |         0.001826 |     4.1 % | epic      |
        | Smartwatch |    800.000 |         0.001118 |     2.5 % | epic      |
        | HP         |  3.000.000 |         0.000577 |     1.3 % | epic      |
        | iPhone     | 15.000.000 |         0.000258 |     0.6 % | legendary |

        Total bobot ≈ **0.04446**. Total drop rate = **100 %**.

        Catatan: kalau ada hadiah ke-11 ditambahkan, `total_bobot` ikut bertambah,
        dan SEMUA persentase di atas otomatis turun sedikit untuk menjaga total tetap 100 %.

        ---

        ## 5. Penentuan Tier (Label UI)

        Tier hanya **label tampilan** (untuk warna segmen / badge), dihitung dari drop rate:

        | Drop Rate        | Tier      |
        |------------------|-----------|
        | ≥ 15 %           | common    |
        | 5 % – 15 %       | rare      |
        | 1 % – 5 %        | epic      |
        | < 1 %            | legendary |

        ---

        ## 6. Implementasi (Laravel / PHP)

        ### 6.1 Hitung rarity semua hadiah

        ```php
        const RARITY_K = 0.5; // mode halus, jangan diubah tanpa alasan

        function calculateRarities(array $prizes): array
        {
            // 1. Hanya hadiah yang masih ada stok
            $available = array_filter($prizes, fn ($p) => $p['stock'] > 0);

            // 2. Bobot terbalik tiap hadiah: 1 / sqrt(harga)
            $weights = [];
            foreach ($available as $p) {
                $weights[$p['id']] = 1 / pow($p['price'], RARITY_K);
            }

            // 3. Total bobot (otomatis menyesuaikan jumlah item)
            $total = array_sum($weights);

            // 4. Drop rate + tier
            return array_map(function ($p) use ($weights, $total) {
                $rate = $weights[$p['id']] / $total; // 0..1
                return [
                    ...$p,
                    'drop_rate' => round($rate * 100, 2), // persen, untuk ditampilkan
                    'rarity'    => tierFromRate($rate),
                ];
            }, array_values($available));
        }

        function tierFromRate(float $rate): string
        {
            return match (true) {
                $rate >= 0.15 => 'common',
                $rate >= 0.05 => 'rare',
                $rate >= 0.01 => 'epic',
                default       => 'legendary',
            };
        }
        ```

        ### 6.2 Pilih hadiah saat user spin (weighted random)

        ```php
        function pickPrize(array $prizesWithRate): array
        {
            $rand = mt_rand() / mt_getrandmax(); // 0..1
            $cumulative = 0;

            foreach ($prizesWithRate as $p) {
                $cumulative += $p['drop_rate'] / 100;
                if ($rand <= $cumulative) {
                    return $p;
                }
            }

            return end($prizesWithRate); // fallback jaga-jaga pembulatan
        }
        ```

        Setelah hadiah terpilih: kurangi `stock` hadiah tersebut sebanyak 1 dan catat ke
        riwayat kemenangan user.

        ---

        ## 7. Aturan & Edge Case (WAJIB diperhatikan AI)

        1. **Jangan simpan `drop_rate` di database.** Hanya simpan `title` dan `price`.
        Drop rate selalu dihitung ulang saat dibutuhkan.
        2. **Stok habis = dikeluarkan** dari perhitungan bobot. Kalau tidak, user bisa
        "menang" hadiah yang sudah kosong.
        3. **k dikunci di 0.5.** Jangan ubah kecuali diminta. Kalau perlu fleksibel,
        simpan di tabel `settings`, bukan di-hardcode tersebar.
        4. **Konsistensi backend.** Hasil spin HARUS ditentukan di backend (server-side),
        bukan di Flutter. Frontend hanya menampilkan animasi roda ke hasil yang sudah
        diputuskan server. Ini mencegah kecurangan.
        5. **Pembulatan.** Tampilkan drop rate dengan 2 desimal. Tapi untuk logika
        `pickPrize`, gunakan nilai bobot asli kalau memungkinkan agar akurat.

        ---

        ## 8. Ringkasan untuk AI

        > Rarity = fungsi dari harga, dihitung dinamis dengan rumus `bobot = 1 / sqrt(harga)`,
        > lalu `drop_rate = bobot / total_bobot`. Murah = sering keluar, mahal = jarang keluar.
        > Hadiah stok-habis dikeluarkan. Hasil spin diputuskan server pakai weighted random.
        > Tidak ada drop rate yang disimpan; semuanya dihitung ulang setiap kali daftar hadiah berubah.

3.  Baru implementasi bertahap (Hadiah → Mission → Spinner), Maksimalkan penggunaan Magic UI untuk Tampilannya.
