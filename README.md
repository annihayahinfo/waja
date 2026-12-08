# SIM SDIT ANNIHAYAH — Frontend (GitHub Pages)

Tampilan aplikasi Sistem Informasi Sekolah. Seluruh data tersimpan di Google Sheets/Drive melalui
Google Apps Script yang bertindak sebagai REST API (berkas backend `Kode.gs` dan kawan-kawannya
**tidak** ada di folder ini).

## Isi folder
```
index.html          ← halaman utama (harus di root repository)
css/style.css
js/config.js        ← ISI URL Apps Script (GAS_URL) di sini sebelum push
js/*.js             ← modul aplikasi (React, diterjemahkan di peramban)
PANDUAN-INSTALASI.md
```

## Langkah singkat
1. Deploy backend Apps Script, salin URL berakhiran `/exec`.
2. Tempel URL itu ke `GAS_URL` di `js/config.js`.
3. `git init` di folder ini, push ke repository GitHub (Public), aktifkan Pages (branch `main`, folder `/ (root)`, Enforce HTTPS).

Panduan lengkap: lihat `PANDUAN-INSTALASI.md`.

Pemindai absensi layar penuh: `https://USERNAME.github.io/NAMA-REPO/?mode=scanner`
