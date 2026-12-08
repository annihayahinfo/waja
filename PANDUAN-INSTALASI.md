# 📋 PANDUAN INSTALASI — SIM SDIT ANNIHAYAH (GitHub Pages + Google Apps Script API)

Arsitektur: **tampilan** di GitHub Pages, **data & logika** tetap di Google Apps Script + Google Sheets/Drive
yang sudah Anda pakai. Database lama **tidak berubah**, semua data dan akun tetap.

```
GitHub Pages (index.html, css/, js/)  ──fetch──►  Apps Script (Kode.gs = REST API)  ──►  Google Sheets & Drive
```

---

## BAGIAN A — BACKEND (Google Apps Script)

1. Buka proyek Apps Script SIM Anda yang lama.
2. Buka berkas **`Kode.gs`** → hapus isinya → tempel seluruh isi **`Kode.gs` yang baru** (dari chat).
   - Berkas lain (`Database.gs`, `Auth.gs`, `AbsensiQR.gs`, `NaikKelas.gs`, `Wajah.gs`, `DaftarSatu.gs`, `Setup.gs`, dst.) **tidak diubah**.
   - Berkas tampilan lama (`Index.html`, `Stylesheet.html`, `JS_*.html`) sudah tidak dipakai. Boleh dibiarkan atau dihapus; keduanya tidak mengganggu.
3. **Deploy ulang** (jangan buat URL baru kalau tidak perlu):
   - **Deploy → Manage deployments → ✏️ (Edit)** pada deployment yang ada → **Version: New version** → **Deploy**.
   - Pastikan: **Execute as: Me** dan **Who has access: Anyone**.
   - Bila membuat deployment baru: **Deploy → New deployment → Web app**, atur kedua pilihan di atas, lalu **salin URL `/exec`**.
4. Tes backend: buka URL `/exec` di tab browser. Harus tampil teks JSON seperti
   `{"success":true,"data":{"aplikasi":"SIM SDIT ANNIHAYAH API",...},"message":"API aktif"}`.
   - Kalau malah diminta login Google → akses belum **Anyone**.

> Bila Anda belum pernah menjalankan `setupAplikasi()` setelah upgrade-upgrade terakhir, jalankan sekali dari editor
> (menambah tab/kolom baru; data lama aman).

---

## BAGIAN B — FRONTEND (GitHub Pages)

### Folder kerja
Ekstrak ZIP **`sim-sdit-annihayah.zip`**. Folder hasil ekstraksi bernama **`sim-sdit-annihayah`** dan **itulah folder tempat `git init` dijalankan**.
Di dalamnya langsung terlihat `index.html`, `css`, `js` (tidak ada folder pembungkus lain).

### Langkah 1 — Isi alamat backend
Buka **`js/config.js`** dengan Notepad, ganti `XXXX` agar menjadi URL `/exec` Anda:
```js
const GAS_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
```
Simpan.

### Langkah 2 — Install Git (sekali saja)
Windows: https://git-scm.com/download/win (pengaturan default). Buka **PowerShell**, cek: `git --version`.
Lalu (sekali seumur komputer):
```powershell
git config --global user.name "Nama Anda"
git config --global user.email "email-akun-github@contoh.com"
```

### Langkah 3 — Buat repository di GitHub
github.com → **+ → New repository** → nama (mis. `sim-sdit-annihayah`) → **Public** →
**jangan** centang README/.gitignore/license → **Create repository**.

### Langkah 4 — Masuk ke folder yang benar dan CEK isinya
Buka folder `sim-sdit-annihayah` di File Explorer → klik address bar → ketik `powershell` → Enter.
```powershell
dir
```
Yang harus terlihat: **`index.html`**, folder **`css`**, folder **`js`**.
Kalau yang terlihat justru folder lain (bukan `index.html`), Anda satu level salah folder — jangan lanjut, masuk ke folder yang berisi `index.html`.

### Langkah 5 — Push pertama (satu per satu)
```powershell
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
- Ada **titik** di akhir `git add .`.
- Saat diminta password, gunakan **Personal Access Token** (bukan password akun): github.com/settings/tokens →
  *Generate new token (classic)* → centang **repo** → salin token (`ghp_...`). Saat paste, layar tampak kosong — itu normal; tekan Enter.
- Alternatif tanpa terminal: **GitHub Desktop** → Add Local Repository → Publish.

### Langkah 6 — Aktifkan GitHub Pages
Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch **main** · **/ (root)** → **Save** → centang **Enforce HTTPS**.
Tunggu 1–2 menit; muncul `https://USERNAME.github.io/NAMA-REPO/`.

### Langkah 7 — Uji
1. Buka URL situs. Muncul promo pembuka lalu halaman login.
2. Masuk dengan akun admin Anda → data harus tampil.
3. Tekan **F12 → Console** bila ada masalah dan kirim screenshot-nya.

### Update / redeploy
Setiap ada perubahan berkas:
```powershell
git add .
git commit -m "Deskripsi perubahan"
git push
```
Tunggu 1–2 menit, lalu **Ctrl+Shift+R**. Bila yang berubah hanya backend (`.gs`), cukup deploy ulang Apps Script (**New version**) — frontend tidak perlu di-push.

---

## Catatan penting
- **Pemindai absensi layar penuh:** `https://USERNAME.github.io/NAMA-REPO/?mode=scanner`. Kamera berjalan langsung di situs (HTTPS), tombol "Buka di tab baru" membuka situs yang sama.
- **Login** tersimpan per tab peramban; menutup tab = harus masuk lagi (sama seperti sebelumnya).
- **Pembukaan pertama** terasa sedikit lebih lama karena kode diterjemahkan di peramban; layar "Memuat…" tampil selama itu.
- Setiap aksi memanggil Apps Script (1–2 detik). Bila ada tulisan *"Gagal terhubung ke server"*, periksa `GAS_URL` dan akses **Anyone**.
- **Setiap ubah backend** wajib **Deploy → New version**, kalau tidak perubahan tidak aktif di URL `/exec`.

## Troubleshooting cepat
| Gejala | Penyebab | Solusi |
|---|---|---|
| Halaman 404 di GitHub Pages | `index.html` tidak di root repo (salah folder saat `git init`) | Buka repo di browser: kalau `index.html` tidak terlihat di root, push ulang dari folder yang benar (`git push -u origin main --force`) |
| Halaman tanpa warna/gaya, Console 404 untuk `.css`/`.js` | Folder `css/` `js/` tidak ikut / berkas rata di root | Pastikan struktur seperti di Langkah 4 |
| "Alamat server belum diisi" | `GAS_URL` masih `XXXX` | Isi `js/config.js`, lalu `git add . && git commit -m "config" && git push` |
| "Gagal terhubung ke server" | URL salah / akses bukan Anyone / belum deploy New version | Cek Bagian A langkah 3–4 |
| Login berhasil tapi data tidak ada | Backend lama belum diganti `Kode.gs` baru | Ulangi Bagian A |
| `Password authentication is not supported` | Memakai password akun | Pakai Personal Access Token |
| `remote origin already exists` | Sudah pernah `remote add` | Lewati, lanjut `git push` |
| Tampil versi lama setelah push | Cache | Ctrl+Shift+R atau jendela Incognito |
| Kamera tidak menyala | Izin kamera ditolak | Izinkan kamera di ikon gembok address bar |
