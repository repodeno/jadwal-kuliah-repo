# Sistem Jadwal Kuliah — React Native (Expo)

Tugas Praktikum Pemrograman Mobile: Handling Lists & Data Rendering
(`.map()`, `FlatList`, `SectionList`) dalam satu proyek, data statis (hardcode).

## Cara Menjalankan

```bash
npm install
npx expo start
```

Lalu scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan:
- `a` → jalankan di Android emulator
- `i` → jalankan di iOS simulator
- `w` → jalankan di browser (web)

## Struktur Proyek

```
JadwalKuliahApp/
├── App.js                          # Bottom tab navigator, 3 halaman
├── src/
│   ├── data/
│   │   └── data.js                 # Semua data statis (array hardcode)
│   └── screens/
│       ├── RingkasanMatkulScreen.js    # Halaman A - .map()
│       ├── DaftarPertemuanScreen.js    # Halaman B - FlatList
│       └── JadwalMingguanScreen.js     # Halaman C - SectionList
├── package.json
└── app.json
```

## Pemetaan Ketentuan Tugas → Implementasi

| Ketentuan | File | Keterangan |
|---|---|---|
| A. Ringkasan Mata Kuliah pakai `.map()` | `RingkasanMatkulScreen.js` | Array `mataKuliahList` di-render dengan `.map()`, key unik = `item.id` |
| B. Daftar Pertemuan pakai `FlatList` | `DaftarPertemuanScreen.js` | 12 item pertemuan (≥10 sesuai syarat), 4 props wajib lengkap |
| — `keyExtractor` | | `(item) => item.id` |
| — `ItemSeparatorComponent` | | Garis pemisah antar-item (`separator`) |
| — `ListHeaderComponent` | | Judul "Daftar Pertemuan" + total pertemuan |
| — `ListEmptyComponent` | | Teks "Belum ada data pertemuan." jika array kosong |
| C. Jadwal per Hari pakai `SectionList` | `JadwalMingguanScreen.js` | Data dikelompokkan per hari (Senin, Selasa, Rabu) via `section.title` |
| — Header seksi beda gaya | | Background solid ungu muda, huruf bold + uppercase, beda total dari card item |
| Data dari array statis | `src/data/data.js` | Semua data (`mataKuliahList`, `pertemuanList`, `jadwalMingguan`) di-hardcode, tidak fetch API |

## Catatan Pengumpulan

Sesuai ketentuan tugas, format pengumpulan adalah **link repository GitHub**. Setelah puas dengan hasilnya, tinggal:

```bash
git init
git add .
git commit -m "Tugas Praktikum: Sistem Jadwal Kuliah - Handling Lists & Data Rendering"
git branch -M main
git remote add origin <URL_REPO_GITHUB_KAMU>
git push -u origin main
```
