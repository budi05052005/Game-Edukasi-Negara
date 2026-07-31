# 🎮 Game Edukasi Membentuk Kata Nama Negara Berbasis Warna

## 📝 Deskripsi Proyek
Game edukasi interaktif untuk meningkatkan kemampuan bahasa Inggris siswa melalui permainan membentuk nama negara dari huruf-huruf acak yang terdapat dalam warna-warna.

## 📁 Struktur Folder

```
Game Edukasi Negara/
│
├── index.html                          # Splash Screen 1 - Gambar & Nama Aplikasi
│
├── pages/                              # Folder untuk semua halaman
│   ├── splash2.html                    # Splash Screen 2 - Loading & Info Singkat
│   ├── splash3.html                    # Splash Screen 3 - Menu Utama (Start, Settings, Exit)
│   ├── category-selection.html         # Halaman Pilihan Kategori (Negara, Hewan, Benda)
│   ├── level-selection.html            # Halaman Pilihan Level
│   ├── game-countries.html             # Halaman Game untuk Kategori Negara
│   ├── game-animals.html               # Halaman Game untuk Kategori Hewan
│   ├── game-objects.html               # Halaman Game untuk Kategori Benda
│   ├── scoreboard.html                 # Halaman Papan Skor
│   └── settings.html                   # Halaman Pengaturan
│
├── css/                                # Folder untuk semua file CSS
│   ├── global-style.css                # Style global untuk semua halaman
│   ├── splash.css                      # Style khusus untuk splash screens
│   ├── menu.css                        # Style untuk menu utama
│   ├── game.css                        # Style untuk halaman game
│   └── responsive.css                  # Style untuk responsivitas
│
├── js/                                 # Folder untuk semua file JavaScript
│   ├── app.js                          # JavaScript utama & routing
│   ├── splash-animation.js             # Animasi untuk splash screens
│   ├── game-logic.js                   # Logika permainan utama
│   ├── game-countries.js               # Logika khusus game negara
│   ├── game-animals.js                 # Logika khusus game hewan
│   ├── game-objects.js                 # Logika khusus game benda
│   ├── audio-manager.js                # Manajemen audio (musik & efek suara)
│   ├── scoreboard.js                   # Manajemen skor & poin
│   └── settings.js                     # Pengaturan aplikasi
│
├── assets/                             # Folder untuk semua aset
│   ├── images/                         # Folder untuk gambar
│   │   ├── splash/                     # Gambar untuk splash screens
│   │   │   ├── app-logo.png            # Logo aplikasi
│   │   │   ├── loading.gif             # Animasi loading
│   │   │   └── preview.png             # Preview aplikasi
│   │   ├── countries/                  # Gambar negara
│   │   ├── animals/                    # Gambar hewan
│   │   └── objects/                    # Gambar benda
│   │
│   ├── flags/                          # Folder untuk bendera negara
│   │   ├── indonesia.png
│   │   ├── malaysia.png
│   │   ├── singapore.png
│   │   ├── japan.png
│   │   ├── china.png
│   │   └── ... (bendera negara lainnya)
│   │
│   └── audio/                          # Folder untuk audio
│       ├── background/                 # Musik latar
│       │   ├── menu-music.mp3
│       │   └── game-music.mp3
│       └── effects/                    # Efek suara
│           ├── click.mp3               # Suara klik tombol
│           ├── correct.mp3             # Suara jawaban benar
│           ├── wrong.mp3               # Suara jawaban salah
│           └── win.mp3                 # Suara menang
│
└── README.md                           # File dokumentasi ini

```

## 🎯 Fitur Utama

1. **Tiga Splash Screen**
   - Screen 1: Logo dan nama aplikasi
   - Screen 2: Loading animasi dengan informasi singkat
   - Screen 3: Menu utama dengan tombol fitur

2. **Menu Utama**
   - Tombol Mulai
   - Tombol Pengaturan
   - Tombol Keluar
   - Papan Skor / Jumlah Poin

3. **Kategori Permainan**
   - Negara (dengan bendera)
   - Hewan
   - Benda

4. **Sistem Level**
   - Multiple level untuk setiap kategori
   - Tingkat kesulitan meningkat

5. **Gameplay**
   - Warna-warna dengan huruf acak
   - Siswa membentuk nama negara/hewan/benda
   - Audio feedback untuk interaksi
   - Gambar dan bendera sebagai petunjuk

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan animasi
- **JavaScript** - Logika permainan dan interaktivitas
- **Bootstrap 5** - Framework CSS untuk responsivitas

## 📋 Alur Aplikasi

```
Splash 1 (Logo) 
    ↓
Splash 2 (Loading)
    ↓
Splash 3 (Menu Utama)
    ↓
Pilihan Kategori (Negara/Hewan/Benda)
    ↓
Pilihan Level
    ↓
Gameplay
    ↓
Hasil & Skor
```

## 🚀 Cara Menjalankan

1. Buka file `index.html` di browser
2. Aplikasi akan otomatis menjalankan splash screens
3. Klik tombol "Mulai" untuk memulai permainan
4. Pilih kategori dan level yang diinginkan
5. Mainkan dan nikmati!

## 📝 Catatan Pengembangan

- Setiap file HTML sudah include Bootstrap CDN
- CSS terpisah untuk maintainability yang lebih baik
- JavaScript modular untuk setiap fitur
- Aset (gambar, audio, bendera) terorganisir dalam folder terpisah
