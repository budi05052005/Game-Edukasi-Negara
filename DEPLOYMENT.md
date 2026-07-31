# 🚀 Panduan Hosting & Deployment

Game ini sudah siap untuk di-online-kan agar bisa diakses publik!

## 1. Hosting Gratis (Rekomendasi)

### Opsi A: GitHub Pages (Paling Mudah)
1.  Buat akun di [GitHub.com](https://github.com).
2.  Buat repository baru (nama bebas, misal: `word-quest`).
3.  Upload semua file dalam folder `Game Edukasi Negara` ke repository tersebut.
4.  Masuk ke **Settings** -> **Pages**.
5.  Pilih **Source**: `Deploy from a branch` -> `main` / `master` -> `/ (root)`.
6.  Klik **Save**. Tunggu beberapa menit, link game akan muncul (misal: `username.github.io/word-quest`).

### Opsi B: Vercel / Netlify (Lebih Cepat)
1.  Buka [Vercel.com](https://vercel.com) atau [Netlify.com](https://netlify.com).
2.  Drag & Drop folder `Game Edukasi Negara` ke dashboard mereka.
3.  Tunggu proses upload selesai.
4.  Game langsung online dengan link `word-quest.vercel.app`.

## 2. API Data

Game ini menyediakan data dalam format JSON yang bisa diakses publik setelah hosting:
-   **URL API**: `[Link Website Anda]/api/data.json`
-   **Format**: JSON (Berisi semua data Negara, Hewan, dan Benda)
-   **Kegunaan**: Bisa digunakan oleh aplikasi lain atau untuk belajar membuat fetch data.

## 3. Fitur Mobile (PWA)

Game ini sudah mendukung **PWA (Progressive Web App)**!
-   **Install di HP**: Buka link game di Chrome/Safari HP -> Klik "Add to Home Screen" / "Install App".
-   **Offline Mode**: Bisa dimainkan tanpa internet setelah install.
-   **Icon**: Pastikan Anda menambahkan file icon di `assets/icons/` (lihat `manifest.json`).

## 4. Struktur Database

Database game ini menggunakan file statis JavaScript (`js/data-*.js`) dan JSON (`api/data.json`) sehingga **tidak perlu server database** (seperti MySQL/PostgreSQL). Ini membuat game:
-   Lebih cepat
-   Gratis hosting selamanya
-   Mudah dipindahkan

Selamat mempublikasikan game Anda! 🎮
