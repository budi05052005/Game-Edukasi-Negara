# 📦 Panduan Mendapatkan Assets

## 🖼️ Gambar

### Sumber Gambar Gratis (Free & Royalty-Free)

1. **Unsplash** (https://unsplash.com/)
   - Kualitas tinggi
   - Tidak perlu attribution untuk kebanyakan
   - Cocok untuk: gambar negara, hewan, benda

2. **Pexels** (https://www.pexels.com/)
   - Gratis untuk komersial
   - Banyak kategori
   - Download berbagai ukuran

3. **Pixabay** (https://pixabay.com/)
   - Lebih dari 2 juta gambar gratis
   - Termasuk ilustrasi dan vector

4. **Freepik** (https://www.freepik.com/)
   - Gratis dengan attribution
   - Banyak ilustrasi

5. **Flaticon** (https://www.flaticon.com/)
   - Icon gratis
   - Cocok untuk logo aplikasi

### Bendera Negara

1. **Flagpedia** (https://flagpedia.net/)
   - Download gratis berbagai ukuran
   - Format PNG dengan background transparan

2. **Country Flags** (https://www.countryflags.com/)
   - Gratis untuk non-komersial
   - Berbagai format

### Cara Download Gambar

**Untuk Negara:**
```
1. Pergi ke Unsplash/Pexels
2. Search: "[Nama Negara] landmark" atau "[Nama Negara] culture"
   Contoh: "Japan landmark", "Indonesia culture"
3. Pilih gambar yang representatif
4. Download ukuran medium (800x600px sudah cukup)
5. Rename sesuai format: [country-name].jpg
   Contoh: japan.jpg, indonesia.jpg
6. Place di: assets/images/countries/
```

**Untuk Hewan:**
```
1. Search: "[Nama Hewan]"
   Contoh: "elephant", "cat", "butterfly"
2. Pilih gambar yang jelas dan menarik
3. Download ukuran medium
4. Rename: [animal-name].jpg
5. Place di: assets/images/animals/
```

**Untuk Benda:**
```
1. Search: "[Nama Benda]"
   Contoh: "computer", "book", "guitar"
2. Pilih gambar yang clean dan fokus pada objek
3. Download ukuran medium
4. Rename: [object-name].jpg
5. Place di: assets/images/objects/
```

**Untuk Bendera:**
```
1. Pergi ke Flagpedia.net
2. Search negara yang diinginkan
3. Download ukuran 200x133px atau similar
4. Format PNG dengan background transparan
5. Rename: [country-name].png
6. Place di: assets/flags/
```

---

## 🎵 Audio

### Sumber Audio Gratis

1. **Freesound** (https://freesound.org/)
   - Sound effects gratis
   - Cocok untuk: click, correct, wrong, win, lose

2. **Zapsplat** (https://www.zapsplat.com/)
   - Banyak sound effects
   - Gratis dengan attribution

3. **Mixkit** (https://mixkit.co/free-sound-effects/)
   - Free tanpa attribution
   - Musik dan sound effects

4. **Bensound** (https://www.bensound.com/)
   - Background music gratis
   - Cocok untuk menu dan game music

5. **Purple Planet** (https://www.purple-planet.com/)
   - Royalty-free music
   - Berbagai genre

### Sound Effects yang Dibutuhkan

**Effects Folder:**
```
click.mp3          → Search: "button click", "ui click"
correct.mp3        → Search: "success sound", "correct answer", "ding"
wrong.mp3          → Search: "error sound", "wrong answer", "buzzer"
win.mp3            → Search: "victory", "win game", "success fanfare"
lose.mp3           → Search: "game over", "fail", "lose sound"
hint.mp3           → Search: "notification", "hint sound", "ping"
level-complete.mp3 → Search: "level complete", "stage clear"
countdown.mp3      → Search: "countdown beep", "timer tick"
```

**Background Music:**
```
menu-music.mp3     → Search: "upbeat background music", "game menu music"
                     Genre: Cheerful, Upbeat (60-90 seconds loop)

game-music.mp3     → Search: "game background music", "casual game music"
                     Genre: Fun, Engaging (60-120 seconds loop)

victory-music.mp3  → Search: "victory music", "win celebration"
                     Genre: Triumphant (15-30 seconds)
```

### Cara Download Audio

```
1. Pergi ke Freesound/Mixkit/Zapsplat
2. Search berdasarkan deskripsi di atas
3. Preview dulu untuk memastikan cocok
4. Download format MP3 (recommended)
5. Convert ke MP3 jika perlu (gunakan online converter)
6. Rename sesuai nama file yang dibutuhkan
7. Place di folder yang sesuai:
   - Background music → assets/audio/background/
   - Sound effects → assets/audio/effects/
```

---

## 🎨 Logo & Splash Images

### Logo Aplikasi (`app-logo.png`)

**Option 1: Buat Sendiri**
- Gunakan Canva (https://www.canva.com/)
- Template: Logo Education
- Size: 512x512px
- Export PNG dengan background transparan

**Option 2: Generator**
- Hatchful by Shopify (https://hatchful.shopify.com/)
- Free logo maker
- Customize dengan tema education

**Tema Logo:**
- Icon: Globe, Book, atau Puzzle
- Colors: Bright & Colorful (sesuai tema edukasi)
- Text: Nama aplikasi Anda

### Loading GIF (`loading.gif`)

**Sumber Free Loading Animation:**
1. **Loading.io** (https://loading.io/)
   - Buat custom loading animation
   - Download sebagai GIF
   - Animated spinner, dots, bars, dll

2. **GIPHY** (https://giphy.com/)
   - Search: "loading"
   - Banyak pilihan animasi loading

### Background Images

- Unsplash/Pexels
- Search: "education background", "gradient background", "colorful background"
- Atau buat dengan CSS gradient (lebih ringan)

---

## 🔧 Tools untuk Optimize Assets

### Image Optimization
1. **TinyPNG** (https://tinypng.com/)
   - Compress PNG/JPG tanpa kehilangan kualitas
   - Reduce file size hingga 70%

2. **Squoosh** (https://squoosh.app/)
   - Google's image compression tool
   - Berbagai format

### Audio Optimization
1. **Online Audio Converter** (https://online-audio-converter.com/)
   - Convert ke MP3
   - Compress audio
   - Recommended bitrate: 128 kbps (balance quality & size)

2. **MP3 Smaller** (https://www.mp3smaller.com/)
   - Reduce MP3 file size
   - Maintain quality

---

## 📐 Ukuran Recommended

### Images
```
Logo:           512x512px     (PNG, transparent)
Splash:         1920x1080px   (JPG)
Loading GIF:    200x200px     (GIF)
Countries:      800x600px     (JPG, compressed)
Animals:        800x600px     (JPG, compressed)
Objects:        800x600px     (JPG, compressed)
Flags:          200x133px     (PNG, transparent)
```

### Audio
```
Background Music:  128 kbps, stereo, 60-120s loop
Sound Effects:     96-128 kbps, mono, 1-3s
```

---

## ✅ Quick Checklist Sebelum Upload Asset

- [ ] Gambar sudah di-compress (<200KB per gambar)
- [ ] Format nama file lowercase dan konsisten
- [ ] Audio format MP3, tidak terlalu besar (<500KB)
- [ ] Logo PNG dengan background transparan
- [ ] Bendera ukuran konsisten (200x133px)
- [ ] Test semua asset loading di browser
- [ ] Pastikan tidak ada copyright issue

---

## 🚀 Alternative: Placeholder Sementara

Jika belum siap download semua asset, gunakan placeholder:

### Gambar Placeholder
- **Placeholder.com** (https://placeholder.com/)
  - `https://via.placeholder.com/800x600?text=Indonesia`
  - Replace "Indonesia" dengan nama item

### Icon Placeholder
- **Font Awesome** (https://fontawesome.com/)
  - Icon gratis untuk sementara
  - Replace dengan gambar asli nanti

### Audio Placeholder
- Gunakan browser's default sound atau
- Buat function kosong dulu, isi audio nanti

---

## 💡 Tips

1. **Batch Download**: Download semua gambar satu kategori sekaligus
2. **Naming Convention**: Konsisten dengan lowercase dan hyphen
3. **Organization**: Organize downloads di folder terpisah dulu
4. **Attribution**: Catat sumber untuk credit jika perlu
5. **Backup**: Simpan original files sebelum compress
6. **Testing**: Test 1-2 asset dulu sebelum download semua

---

## 📞 Jika Butuh Bantuan

- Unsplash API bisa digunakan untuk auto-fetch gambar
- Pixabay API juga tersedia untuk integrasi
- Atau bisa gunakan placeholder dulu, isi asset belakangan

**Happy Asset Hunting! 🎨🎵**
