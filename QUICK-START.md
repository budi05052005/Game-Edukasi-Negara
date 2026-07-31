# 🚀 Quick Start Guide - Game Edukasi Negara

## 📋 Apa yang Sudah Disiapkan?

### ✅ Struktur Folder Lengkap
```
Game Edukasi Negara/
├── assets/          (Folder untuk gambar, audio, bendera)
├── css/             (Folder untuk file CSS)
├── js/              (Folder untuk file JavaScript)
├── pages/           (Folder untuk halaman HTML)
└── Dokumentasi      (README, STRUCTURE, CHECKLIST, ASSETS-GUIDE)
```

### ✅ Data Game Sudah Siap
- **30 Negara** (Level 1: 10, Level 2: 10, Level 3: 10)
- **30 Hewan** (Level 1: 10, Level 2: 10, Level 3: 10)
- **30 Benda** (Level 1: 10, Level 2: 10, Level 3: 10)

File data ada di:
- `js/data-countries.js`
- `js/data-animals.js`
- `js/data-objects.js`

---

## 🎯 Langkah Selanjutnya

### Step 1: Baca Dokumentasi (5 menit)
1. Baca `README.md` untuk overview proyek
2. Baca `STRUCTURE.md` untuk detail struktur
3. Baca `CHECKLIST.md` untuk tracking progress

### Step 2: Download Assets (30-60 menit)
1. Baca `ASSETS-GUIDE.md`
2. Download gambar dari Unsplash/Pexels:
   - 30 gambar negara
   - 30 gambar hewan
   - 30 gambar benda
   - 30 bendera negara
   - Logo aplikasi
   - Background images
3. Download audio dari Freesound/Mixkit:
   - 3 background music
   - 8 sound effects

### Step 3: Mulai Coding

#### A. Buat Global CSS (30 menit)
```bash
# File: css/global-style.css
- Setup CSS variables (colors, fonts)
- Reset CSS
- Typography
- Utility classes
- Button styles
- Animations
```

#### B. Buat Main App JS (30 menit)
```bash
# File: js/app.js
- Initialization code
- Routing logic
- LocalStorage setup
- Utility functions
```

#### C. Buat Splash Screens (1-2 jam)
```bash
# 3 files:
1. index.html + css/splash.css
2. pages/splash2.html
3. pages/splash3.html
+ js/splash-animation.js
```

#### D. Buat Core Pages (2-3 jam)
```bash
1. pages/category-selection.html + css/menu.css
2. pages/level-selection.html
3. pages/game-countries.html + css/game.css
+ js/game-logic.js
```

#### E. Complete Additional Features (2-3 jam)
```bash
1. pages/game-animals.html
2. pages/game-objects.html
3. pages/scoreboard.html
4. pages/settings.html
+ Related JS files
```

---

## 💻 Template Code untuk Memulai

### Template HTML
Setiap file HTML harus punya struktur ini:

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[Nama Halaman] - Game Edukasi Negara</title>
    
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Custom CSS -->
    <link rel="stylesheet" href="[path-to-css]/global-style.css">
    <link rel="stylesheet" href="[path-to-css]/[specific].css">
</head>
<body>
    
    <!-- Content here -->
    
    <!-- Bootstrap 5 JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    
    <!-- Custom JS -->
    <script src="[path-to-js]/app.js"></script>
    <script src="[path-to-js]/[specific].js"></script>
</body>
</html>
```

### Template CSS (global-style.css starter)
```css
/* ===== CSS Variables ===== */
:root {
    /* Colors */
    --primary-color: #4A90E2;
    --secondary-color: #F39C12;
    --success-color: #27AE60;
    --danger-color: #E74C3C;
    --warning-color: #F1C40F;
    --info-color: #3498DB;
    
    /* Backgrounds */
    --bg-dark: #2C3E50;
    --bg-light: #ECF0F1;
    --bg-white: #FFFFFF;
    
    /* Text */
    --text-dark: #2C3E50;
    --text-light: #FFFFFF;
    --text-muted: #7F8C8D;
    
    /* Fonts */
    --font-main: 'Poppins', sans-serif;
    
    /* Spacing */
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    --spacing-xl: 3rem;
    
    /* Border Radius */
    --radius-sm: 0.5rem;
    --radius-md: 1rem;
    --radius-lg: 1.5rem;
    --radius-round: 50%;
    
    /* Shadows */
    --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
    --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
    --shadow-lg: 0 10px 15px rgba(0,0,0,0.2);
}

/* ===== Reset CSS ===== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: var(--font-main);
    color: var(--text-dark);
    line-height: 1.6;
    overflow-x: hidden;
}

/* ===== Animations ===== */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideInUp {
    from {
        transform: translateY(30px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

/* ===== Utility Classes ===== */
.fade-in {
    animation: fadeIn 0.5s ease-in;
}

.slide-in-up {
    animation: slideInUp 0.6s ease-out;
}
```

---

## 🎨 Color Scheme Recommendation

**Option 1: Bright & Cheerful**
```css
--primary: #FF6B6B    /* Red-pink */
--secondary: #4ECDC4  /* Teal */
--accent: #FFE66D     /* Yellow */
--success: #95E1D3    /* Mint green */
```

**Option 2: Fun & Vibrant**
```css
--primary: #6C5CE7    /* Purple */
--secondary: #00B894  /* Green */
--accent: #FDCB6E     /* Orange-yellow */
--success: #00CEC9    /* Cyan */
```

**Option 3: Educational Classic**
```css
--primary: #3498DB    /* Blue */
--secondary: #E74C3C  /* Red */
--accent: #F39C12     /* Orange */
--success: #2ECC71    /* Green */
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */

/* Extra Small Devices (phones, less than 576px) */
/* Default styles */

/* Small Devices (landscape phones, 576px and up) */
@media (min-width: 576px) {
    /* ... */
}

/* Medium Devices (tablets, 768px and up) */
@media (min-width: 768px) {
    /* ... */
}

/* Large Devices (desktops, 992px and up) */
@media (min-width: 992px) {
    /* ... */
}

/* Extra Large Devices (large desktops, 1200px and up) */
@media (min-width: 1200px) {
    /* ... */
}
```

---

## 🔊 Audio Setup (audio-manager.js starter)

```javascript
// Audio Manager
class AudioManager {
    constructor() {
        this.bgMusic = null;
        this.sfx = {};
        this.musicVolume = 0.7;
        this.sfxVolume = 0.8;
        this.loadSettings();
    }
    
    loadSettings() {
        const settings = JSON.parse(localStorage.getItem('settings')) || {};
        this.musicVolume = settings.musicVolume || 0.7;
        this.sfxVolume = settings.sfxVolume || 0.8;
    }
    
    playBGMusic(src) {
        if (this.bgMusic) this.bgMusic.pause();
        this.bgMusic = new Audio(src);
        this.bgMusic.volume = this.musicVolume;
        this.bgMusic.loop = true;
        this.bgMusic.play();
    }
    
    playSFX(name, src) {
        const sfx = new Audio(src);
        sfx.volume = this.sfxVolume;
        sfx.play();
    }
    
    setMusicVolume(vol) {
        this.musicVolume = vol;
        if (this.bgMusic) this.bgMusic.volume = vol;
    }
    
    setSFXVolume(vol) {
        this.sfxVolume = vol;
    }
}

const audioManager = new AudioManager();
```

---

## 💾 LocalStorage Structure

```javascript
// Settings
localStorage.setItem('settings', JSON.stringify({
    musicVolume: 0.7,
    sfxVolume: 0.8,
    language: 'id'
}));

// Scores
localStorage.setItem('scores', JSON.stringify({
    countries: [100, 95, 90, 85, 80],
    animals: [95, 90, 85, 80, 75],
    objects: [90, 85, 80, 75, 70]
}));

// Progress (unlocked levels)
localStorage.setItem('progress', JSON.stringify({
    countries: 1,  // current unlocked level
    animals: 1,
    objects: 1
}));
```

---

## 🐛 Testing Checklist

- [ ] Semua link navigasi bekerja
- [ ] Audio play/pause berfungsi
- [ ] LocalStorage save/load bekerja
- [ ] Game logic benar (scramble, validate)
- [ ] Timer countdown akurat
- [ ] Score calculation benar
- [ ] Responsive di mobile, tablet, desktop
- [ ] Cross-browser testing (Chrome, Firefox, Edge)
- [ ] No console errors
- [ ] Loading performance acceptable

---

## 📖 Resources & References

**Documentation:**
- Bootstrap 5: https://getbootstrap.com/docs/5.3/
- JavaScript MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- CSS Tricks: https://css-tricks.com/

**Tools:**
- VS Code: Text editor
- Chrome DevTools: Debugging
- Lighthouse: Performance testing

**Community:**
- Stack Overflow
- CSS-Tricks
- Dev.to

---

## 💡 Pro Tips

1. **Commit Often**: Git commit setiap selesai 1 fitur
2. **Test Early**: Jangan tunggu semua selesai baru test
3. **Mobile First**: Design untuk mobile dulu
4. **Performance**: Compress gambar sebelum upload
5. **Backup**: Backup code secara berkala
6. **Comments**: Kasih comment di code yang kompleks
7. **Naming**: Consistent naming convention
8. **Organization**: Rapikan code secara berkala

---

## 🎯 Estimated Timeline

| Phase | Task | Time |
|-------|------|------|
| 1 | Download & Setup Assets | 1-2 hours |
| 2 | Global CSS & App JS | 1 hour |
| 3 | Splash Screens | 2-3 hours |
| 4 | Core Game Pages | 4-6 hours |
| 5 | Additional Features | 3-4 hours |
| 6 | Polish & Testing | 2-3 hours |
| **Total** | | **13-19 hours** |

*Untuk developer pemula mungkin perlu 2x lipat waktu*

---

## 🆘 Troubleshooting

**Problem**: Audio tidak play
**Solution**: User must interact dengan page dulu (browser policy)

**Problem**: LocalStorage tidak save
**Solution**: Check browser settings, pastikan third-party cookies enabled

**Problem**: Gambar tidak load
**Solution**: Check path relatif, pastikan case-sensitive di Linux

**Problem**: Layout broken di mobile
**Solution**: Add viewport meta tag, test dengan Chrome DevTools

---

## ✅ Next Action

**Pilih salah satu:**

1. **Langsung Coding**: Mulai dari `index.html` dan `css/global-style.css`
2. **Download Assets Dulu**: Ikuti `ASSETS-GUIDE.md`
3. **Study Code**: Pelajari file `js/data-countries.js` yang sudah ada

**Saran**: Mulai dengan download 1-2 asset untuk test, buat splash screen 1 dulu, test, baru lanjut.

---

**Good Luck & Happy Coding! 🚀**

Jika ada pertanyaan, refer ke dokumentasi atau search online!
