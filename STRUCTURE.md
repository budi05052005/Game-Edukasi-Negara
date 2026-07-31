# 📂 Struktur File Detail Game Edukasi Negara

## 🎯 File HTML (Halaman)

### Root Level
- **index.html** - Splash Screen 1
  - Menampilkan logo aplikasi
  - Nama aplikasi
  - Auto-redirect ke splash2.html setelah 2-3 detik

### Pages Folder (`/pages/`)

- **splash2.html** - Splash Screen 2
  - Loading animation (gif/css animation)
  - Preview singkat aplikasi
  - Teks deskripsi aplikasi
  - Auto-redirect ke splash3.html

- **splash3.html** - Splash Screen 3 (Menu Utama)
  - Tombol "Mulai"
  - Tombol "Pengaturan"
  - Tombol "Keluar"
  - Tombol "Papan Skor"
  - Background musik dimulai

- **category-selection.html** - Pilihan Kategori
  - Card untuk kategori "Negara"
  - Card untuk kategori "Hewan"
  - Card untuk kategori "Benda"
  - Tombol kembali ke menu utama
  - Ikon untuk setiap kategori

- **level-selection.html** - Pilihan Level
  - Level 1 (Mudah) - 3-4 huruf
  - Level 2 (Sedang) - 5-6 huruf
  - Level 3 (Sulit) - 7+ huruf
  - Tombol kembali ke pilihan kategori
  - Status lock/unlock level
  - Bintang rating untuk setiap level

- **game-countries.html** - Game Negara
  - Area warna dengan huruf acak
  - Gambar negara sebagai petunjuk
  - Bendera negara
  - Input area untuk jawaban
  - Tombol submit
  - Timer countdown
  - Skor counter
  - Lives/nyawa
  - Tombol hint
  - Tombol pause

- **game-animals.html** - Game Hewan
  - Similar dengan game-countries.html
  - Disesuaikan untuk kategori hewan
  - Gambar hewan sebagai petunjuk

- **game-objects.html** - Game Benda
  - Similar dengan game-countries.html
  - Disesuaikan untuk kategori benda
  - Gambar benda sebagai petunjuk

- **scoreboard.html** - Papan Skor
  - Top 10 skor tertinggi
  - Skor pemain saat ini
  - Total poin yang dikumpulkan
  - Statistik permainan
  - Tombol reset skor
  - Tombol kembali ke menu

- **settings.html** - Pengaturan
  - Volume musik background
  - Volume efek suara
  - Pilihan bahasa (ID/EN)
  - Difficulty setting
  - Clear data
  - About aplikasi
  - Tombol kembali

---

## 🎨 File CSS (`/css/`)

- **global-style.css**
  - Reset CSS
  - Font imports (Google Fonts)
  - Color variables
  - Typography styles
  - Utility classes
  - Button styles global
  - Animation keyframes

- **splash.css**
  - Splash screen 1 styles
  - Splash screen 2 styles
  - Splash screen 3 styles
  - Loading animations
  - Fade transitions

- **menu.css**
  - Menu utama layout
  - Navigation buttons
  - Category cards
  - Level selection cards
  - Hover effects
  - Active states

- **game.css**
  - Game board layout
  - Color blocks dengan huruf
  - Input area styling
  - Timer styling
  - Score display
  - Lives/hearts display
  - Modal untuk pause/win/lose
  - Progress bars

- **responsive.css**
  - Mobile (< 576px)
  - Tablet (576px - 768px)
  - Desktop (> 768px)
  - Landscape orientations
  - Media queries

---

## ⚙️ File JavaScript (`/js/`)

- **app.js** - Main Application File
  - Initialization
  - Page routing/navigation
  - Global variables
  - LocalStorage management
  - Utility functions

- **splash-animation.js**
  - Splash screen transitions
  - Auto-redirect timers
  - Fade in/out effects
  - Loading progress

- **game-logic.js** - Core Game Logic
  - Random letter generation
  - Word validation
  - Score calculation
  - Timer management
  - Lives management
  - Hint system
  - Game state management

- **game-countries.js**
  - Country data array
  - Country-specific logic
  - Flag loader
  - Country image loader

- **game-animals.js**
  - Animal data array
  - Animal-specific logic
  - Animal image loader

- **game-objects.js**
  - Object data array
  - Object-specific logic
  - Object image loader

- **audio-manager.js**
  - Background music control
  - Sound effects trigger
  - Volume control
  - Mute/unmute
  - Audio preloading

- **scoreboard.js**
  - Score saving to localStorage
  - High score management
  - Ranking calculation
  - Statistics tracking
  - Score display formatting

- **settings.js**
  - Settings save/load
  - Volume adjustments
  - Language switching
  - Data clearing
  - Reset functions

---

## 🖼️ Assets

### Images (`/assets/images/`)

#### Splash (`/splash/`)
- `app-logo.png` - Logo aplikasi (512x512px)
- `loading.gif` - Animasi loading
- `preview.png` - Preview aplikasi
- `background.jpg` - Background splash screen

#### Countries (`/countries/`)
- `indonesia.jpg`
- `malaysia.jpg`
- `singapore.jpg`
- `japan.jpg`
- `china.jpg`
- `thailand.jpg`
- `vietnam.jpg`
- `philippines.jpg`
- `australia.jpg`
- `india.jpg`
- *(Tambahkan sesuai kebutuhan)*

#### Animals (`/animals/`)
- `cat.jpg`
- `dog.jpg`
- `elephant.jpg`
- `tiger.jpg`
- `lion.jpg`
- *(Tambahkan sesuai kebutuhan)*

#### Objects (`/objects/`)
- `table.jpg`
- `chair.jpg`
- `book.jpg`
- `pencil.jpg`
- `bag.jpg`
- *(Tambahkan sesuai kebutuhan)*

### Flags (`/assets/flags/`)
Format: `[country-name].png` (200x133px recommended)
- `indonesia.png`
- `malaysia.png`
- `singapore.png`
- `japan.png`
- `china.png`
- `thailand.png`
- `vietnam.png`
- `philippines.png`
- `australia.png`
- `india.png`
- *(Tambahkan sesuai kebutuhan)*

### Audio (`/assets/audio/`)

#### Background Music (`/background/`)
- `menu-music.mp3` - Musik untuk menu
- `game-music.mp3` - Musik saat bermain
- `victory-music.mp3` - Musik saat menang

#### Sound Effects (`/effects/`)
- `click.mp3` - Suara klik tombol
- `correct.mp3` - Jawaban benar
- `wrong.mp3` - Jawaban salah
- `win.mp3` - Suara menang
- `lose.mp3` - Suara kalah
- `hint.mp3` - Suara hint
- `level-complete.mp3` - Suara selesai level
- `countdown.mp3` - Suara countdown

---

## 🔄 Alur Data & Interaksi

### Splash Screens
```
index.html (2s) → splash2.html (3s) → splash3.html (manual)
```

### Main Flow
```
splash3.html → 
  ├─ category-selection.html →
  │   ├─ Negara → level-selection.html → game-countries.html
  │   ├─ Hewan → level-selection.html → game-animals.html
  │   └─ Benda → level-selection.html → game-objects.html
  ├─ scoreboard.html
  ├─ settings.html
  └─ Exit (confirm dialog)
```

### Data Storage (LocalStorage)
```javascript
{
  "settings": {
    "musicVolume": 70,
    "sfxVolume": 80,
    "language": "id"
  },
  "scores": {
    "countries": [100, 95, 90, ...],
    "animals": [85, 80, 75, ...],
    "objects": [90, 85, 80, ...]
  },
  "progress": {
    "countries": 3,  // level unlocked
    "animals": 2,
    "objects": 1
  }
}
```

---

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 575px
- **Tablet**: 576px - 767px
- **Desktop**: 768px+

---

## 🎨 Color Scheme (akan digunakan di CSS)

```css
:root {
  --primary-color: #4A90E2;
  --secondary-color: #F39C12;
  --success-color: #27AE60;
  --danger-color: #E74C3C;
  --warning-color: #F1C40F;
  --bg-dark: #2C3E50;
  --bg-light: #ECF0F1;
  --text-dark: #2C3E50;
  --text-light: #FFFFFF;
}
```

---

## 🚀 Next Steps

1. Buat file HTML untuk setiap halaman
2. Buat CSS dengan styling menarik
3. Implement JavaScript untuk logika game
4. Tambahkan aset (gambar, audio, bendera)
5. Testing & debugging
6. Optimization & deployment
