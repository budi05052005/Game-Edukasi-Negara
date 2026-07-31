# ✅ Checklist Pembuatan File Game Edukasi

## 📄 File HTML (9 files)

### Root
- [ ] `index.html` - Splash Screen 1 (Logo & Nama Aplikasi)

### Pages Folder
- [ ] `pages/splash2.html` - Splash Screen 2 (Loading & Info)
- [ ] `pages/splash3.html` - Splash Screen 3 (Menu Utama)
- [ ] `pages/category-selection.html` - Pilihan Kategori
- [ ] `pages/level-selection.html` - Pilihan Level
- [ ] `pages/game-countries.html` - Game Negara
- [ ] `pages/game-animals.html` - Game Hewan
- [ ] `pages/game-objects.html` - Game Benda
- [ ] `pages/scoreboard.html` - Papan Skor
- [ ] `pages/settings.html` - Pengaturan

---

## 🎨 File CSS (5 files)

- [ ] `css/global-style.css` - Style global
- [ ] `css/splash.css` - Style splash screens
- [ ] `css/menu.css` - Style menu
- [ ] `css/game.css` - Style game
- [ ] `css/responsive.css` - Responsivitas

---

## ⚙️ File JavaScript (9 files)

### Core Files
- [ ] `js/app.js` - Main application
- [ ] `js/splash-animation.js` - Animasi splash
- [ ] `js/game-logic.js` - Logika game utama
- [ ] `js/audio-manager.js` - Manajemen audio
- [ ] `js/scoreboard.js` - Manajemen skor
- [ ] `js/settings.js` - Pengaturan

### Game Specific Files
- [ ] `js/game-countries.js` - Logika game negara
- [ ] `js/game-animals.js` - Logika game hewan
- [ ] `js/game-objects.js` - Logika game benda

### Data Files (✅ SUDAH DIBUAT)
- [x] `js/data-countries.js` - Data negara (30 negara)
- [x] `js/data-animals.js` - Data hewan (30 hewan)
- [x] `js/data-objects.js` - Data benda (30 benda)

---

## 🖼️ Assets yang Perlu Disiapkan

### Gambar Splash (`assets/images/splash/`)
- [ ] `app-logo.png` - Logo aplikasi (512x512px)
- [ ] `loading.gif` - Animasi loading
- [ ] `preview.png` - Preview aplikasi
- [ ] `background.jpg` - Background

### Gambar Negara (`assets/images/countries/`)
Minimal 30 gambar: indonesia.jpg, malaysia.jpg, singapore.jpg, dll.
- [ ] 10 gambar negara Level 1
- [ ] 10 gambar negara Level 2
- [ ] 10 gambar negara Level 3

### Gambar Hewan (`assets/images/animals/`)
Minimal 30 gambar: cat.jpg, dog.jpg, elephant.jpg, dll.
- [ ] 10 gambar hewan Level 1
- [ ] 10 gambar hewan Level 2
- [ ] 10 gambar hewan Level 3

### Gambar Benda (`assets/images/objects/`)
Minimal 30 gambar: book.jpg, chair.jpg, computer.jpg, dll.
- [ ] 10 gambar benda Level 1
- [ ] 10 gambar benda Level 2
- [ ] 10 gambar benda Level 3

### Bendera Negara (`assets/flags/`)
Minimal 30 bendera (200x133px): indonesia.png, japan.png, dll.
- [ ] 10 bendera Level 1
- [ ] 10 bendera Level 2
- [ ] 10 bendera Level 3

### Audio Background (`assets/audio/background/`)
- [ ] `menu-music.mp3` - Musik menu
- [ ] `game-music.mp3` - Musik game
- [ ] `victory-music.mp3` - Musik kemenangan

### Audio Effects (`assets/audio/effects/`)
- [ ] `click.mp3` - Suara klik
- [ ] `correct.mp3` - Jawaban benar
- [ ] `wrong.mp3` - Jawaban salah
- [ ] `win.mp3` - Menang
- [ ] `lose.mp3` - Kalah
- [ ] `hint.mp3` - Hint
- [ ] `level-complete.mp3` - Selesai level
- [ ] `countdown.mp3` - Countdown

---

## 🔧 Fitur yang Perlu Diimplementasi

### Splash Screens
- [ ] Auto-redirect antar splash screen
- [ ] Fade in/out animations
- [ ] Loading progress bar
- [ ] Skip button (optional)

### Menu Utama
- [ ] Tombol navigasi (Mulai, Settings, Exit, Scoreboard)
- [ ] Background music autoplay
- [ ] Hover effects
- [ ] Welcome animation

### Category Selection
- [ ] 3 card kategori (Negara, Hewan, Benda)
- [ ] Icon untuk setiap kategori
- [ ] Hover animations
- [ ] Back button

### Level Selection
- [ ] 3 level (Easy, Medium, Hard)
- [ ] Lock/unlock system
- [ ] Star rating system
- [ ] Best score display
- [ ] Back button

### Game Play
- [ ] Random letter generation
- [ ] Drag & drop atau click letter
- [ ] Input validation
- [ ] Timer countdown
- [ ] Lives/hearts system
- [ ] Score counter
- [ ] Hint button (deduct points)
- [ ] Pause/resume
- [ ] Win/lose modal
- [ ] Sound effects untuk setiap aksi

### Scoreboard
- [ ] Top 10 high scores
- [ ] Current score display
- [ ] Statistics (total games, wins, accuracy)
- [ ] Category filter
- [ ] Reset scores button

### Settings
- [ ] Music volume slider
- [ ] SFX volume slider
- [ ] Language switch (ID/EN)
- [ ] Clear data button
- [ ] About section
- [ ] Save settings to localStorage

### Data Management
- [ ] LocalStorage untuk scores
- [ ] LocalStorage untuk settings
- [ ] LocalStorage untuk progress
- [ ] Clear data functionality

---

## 🎯 Priority Order (Urutan Pengerjaan yang Disarankan)

### Phase 1: Foundation
1. ✅ Buat struktur folder
2. ✅ Buat data files (countries, animals, objects)
3. [ ] Buat global CSS (colors, fonts, utilities)
4. [ ] Buat app.js (routing & initialization)

### Phase 2: Splash Screens
5. [ ] index.html + splash.css (Splash 1)
6. [ ] splash2.html (Splash 2)
7. [ ] splash3.html (Splash 3 - Menu Utama)
8. [ ] splash-animation.js

### Phase 3: Core Pages
9. [ ] category-selection.html + menu.css
10. [ ] level-selection.html
11. [ ] game-countries.html + game.css
12. [ ] game-logic.js

### Phase 4: Additional Features
13. [ ] game-animals.html & game-animals.js
14. [ ] game-objects.html & game-objects.js
15. [ ] scoreboard.html + scoreboard.js
16. [ ] settings 17. [ ] audio-manager.js

### Phase 5: Polish & Assets
18. [ ] Tambahkan semua gambar
19. [ ] Tambahkan semua audio
20. [ ] responsive.css
21. [ ] Testing & debugging
22. [ ] Optimization

---

## 📝 Notes

- Setiap file HTML harus include Bootstrap CDN
- Gunakan Bootstrap 5 untuk responsivitas
- Pastikan audio tidak autoplay kecuali setelah user interaction
- Test di berbagai browser (Chrome, Firefox, Edge)
- Test di mobile & tablet
- Compress gambar untuk optimasi loading

---

## 🚀 Cara Menggunakan Checklist Ini

1. Tandai checkbox dengan `[x]` setelah file/fitur selesai dibuat
2. Ikuti urutan Priority Order untuk efisiensi
3. Test setiap phase sebelum lanjut ke phase berikutnya
4. Update checklist ini secara berkala

---

**Status Saat Ini:**
- ✅ Struktur folder dibuat
- ✅ File data negara, hewan, benda sudah dibuat
- ⏳ Menunggu pembuatan file HTML, CSS, JS lainnya
- ⏳ Menunggu asset gambar dan audio
