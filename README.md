# Seilakan Menikmati

Game web 2D berjualan sei. Vite + JavaScript biasa, tanpa framework.

    npm install
    cp .env.example .env
    npm run dev

## Deploy ke Vercel

1. Import repo. Vercel mengenali Vite otomatis (build `npm run build`, output `dist`).
2. Isi env `VITE_PUBLIC_URL`, misalnya `https://domain-kamu.com`, tanpa `/` di akhir.
   Dipakai untuk gambar preview link dan tautan di kartu hasil.
3. Kalau nilainya diganti, deploy ulang.

## Isi `src`

- `logic.js`: aturan main, menu, harga, kejadian acak, batas pangkat
- `art.js`: gambar SVG
- `kartu.js`: kartu hasil untuk dibagikan
- `main.js`: layar dan kontrol
