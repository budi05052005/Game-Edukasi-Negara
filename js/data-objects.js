/**
 * Data Benda untuk Game Edukasi
 * Format: nama benda dalam bahasa Inggris
 */

const objectsData = [
    // Level 1 - Easy (3-5 huruf)
    {
        id: 1,
        name: "BOOK",
        indonesian: "Buku",
        level: 1,
        hints: ["Untuk membaca", "Punya banyak halaman"],
        image: "assets/images/objects/book.jpg"
    },
    {
        id: 2,
        name: "CHAIR",
        indonesian: "Kursi",
        level: 1,
        hints: ["Untuk duduk", "Ada di ruang kelas"],
        image: "assets/images/objects/chair.jpg"
    },
    {
        id: 3,
        name: "TABLE",
        indonesian: "Meja",
        level: 1,
        hints: ["Untuk menulis", "Punya permukaan datar"],
        image: "assets/images/objects/table.jpg"
    },
    {
        id: 4,
        name: "PHONE",
        indonesian: "Telepon",
        level: 1,
        hints: ["Alat komunikasi", "Ada di saku"],
        image: "assets/images/objects/phone.jpg"
    },
    {
        id: 5,
        name: "CLOCK",
        indonesian: "Jam",
        level: 1,
        hints: ["Menunjukkan waktu", "Ada di dinding"],
        image: "assets/images/objects/clock.jpg"
    },
    {
        id: 6,
        name: "DOOR",
        indonesian: "Pintu",
        level: 1,
        hints: ["Untuk masuk keluar", "Ada di rumah"],
        image: "assets/images/objects/door.jpg"
    },
    {
        id: 7,
        name: "LAMP",
        indonesian: "Lampu",
        level: 1,
        hints: ["Memberikan cahaya", "Menyala di malam hari"],
        image: "assets/images/objects/lamp.jpg"
    },
    {
        id: 8,
        name: "BALL",
        indonesian: "Bola",
        level: 1,
        hints: ["Bulat", "Untuk bermain"],
        image: "assets/images/objects/ball.jpg"
    },
    {
        id: 9,
        name: "SHOE",
        indonesian: "Sepatu",
        level: 1,
        hints: ["Alas kaki", "Dipakai berpasangan"],
        image: "assets/images/objects/shoe.jpg"
    },
    {
        id: 10,
        name: "SPOON",
        indonesian: "Sendok",
        level: 1,
        hints: ["Alat makan", "Untuk menyendok"],
        image: "assets/images/objects/spoon.jpg"
    },

    // Level 2 - Medium (6-8 huruf)
    {
        id: 11,
        name: "PENCIL",
        indonesian: "Pensil",
        level: 2,
        hints: ["Alat tulis", "Bisa dihapus"],
        image: "assets/images/objects/pencil.jpg"
    },
    {
        id: 12,
        name: "BOTTLE",
        indonesian: "Botol",
        level: 2,
        hints: ["Wadah minuman", "Terbuat dari plastik"],
        image: "assets/images/objects/bottle.jpg"
    },
    {
        id: 13,
        name: "WINDOW",
        indonesian: "Jendela",
        level: 2,
        hints: ["Untuk melihat keluar", "Terbuat dari kaca"],
        image: "assets/images/objects/window.jpg"
    },
    {
        id: 14,
        name: "MIRROR",
        indonesian: "Cermin",
        level: 2,
        hints: ["Memantulkan bayangan", "Ada di kamar mandi"],
        image: "assets/images/objects/mirror.jpg"
    },
    {
        id: 15,
        name: "UMBRELLA",
        indonesian: "Payung",
        level: 2,
        hints: ["Pelindung hujan", "Bisa dilipat"],
        image: "assets/images/objects/umbrella.jpg"
    },
    {
        id: 16,
        name: "ERASER",
        indonesian: "Penghapus",
        level: 2,
        hints: ["Menghapus pensil", "Terbuat dari karet"],
        image: "assets/images/objects/eraser.jpg"
    },
    {
        id: 17,
        name: "WALLET",
        indonesian: "Dompet",
        level: 2,
        hints: ["Menyimpan uang", "Ada di saku"],
        image: "assets/images/objects/wallet.jpg"
    },
    {
        id: 18,
        name: "BASKET",
        indonesian: "Keranjang",
        level: 2,
        hints: ["Wadah barang", "Untuk belanja"],
        image: "assets/images/objects/basket.jpg"
    },
    {
        id: 19,
        name: "CAMERA",
        indonesian: "Kamera",
        level: 2,
        hints: ["Untuk foto", "Mengabadikan momen"],
        image: "assets/images/objects/camera.jpg"
    },
    {
        id: 20,
        name: "GUITAR",
        indonesian: "Gitar",
        level: 2,
        hints: ["Alat musik", "Punya senar"],
        image: "assets/images/objects/guitar.jpg"
    },

    // Level 3 - Hard (9+ huruf)
    {
        id: 21,
        name: "COMPUTER",
        indonesian: "Komputer",
        level: 3,
        hints: ["Alat elektronik", "Untuk bekerja"],
        image: "assets/images/objects/computer.jpg"
    },
    {
        id: 22,
        name: "BACKPACK",
        indonesian: "Tas ransel",
        level: 3,
        hints: ["Tas sekolah", "Dipikul di punggung"],
        image: "assets/images/objects/backpack.jpg"
    },
    {
        id: 23,
        name: "NOTEBOOK",
        indonesian: "Buku catatan",
        level: 3,
        hints: ["Untuk mencatat", "Punya banyak halaman"],
        image: "assets/images/objects/notebook.jpg"
    },
    {
        id: 24,
        name: "KEYBOARD",
        indonesian: "Papan ketik",
        level: 3,
        hints: ["Alat input komputer", "Punya banyak tombol"],
        image: "assets/images/objects/keyboard.jpg"
    },
    {
        id: 25,
        name: "CALCULATOR",
        indonesian: "Kalkulator",
        level: 3,
        hints: ["Alat hitung", "Untuk matematika"],
        image: "assets/images/objects/calculator.jpg"
    },
    {
        id: 26,
        name: "TELEVISION",
        indonesian: "Televisi",
        level: 3,
        hints: ["Alat hiburan", "Menampilkan gambar"],
        image: "assets/images/objects/television.jpg"
    },
    {
        id: 27,
        name: "REFRIGERATOR",
        indonesian: "Kulkas",
        level: 3,
        hints: ["Menyimpan makanan", "Dingin di dalamnya"],
        image: "assets/images/objects/refrigerator.jpg"
    },
    {
        id: 28,
        name: "MICROPHONE",
        indonesian: "Mikrofon",
        level: 3,
        hints: ["Alat rekam suara", "Untuk menyanyi"],
        image: "assets/images/objects/microphone.jpg"
    },
    {
        id: 29,
        name: "HEADPHONE",
        indonesian: "Headphone",
        level: 3,
        hints: ["Untuk mendengar musik", "Dipasang di telinga"],
        image: "assets/images/objects/headphone.jpg"
    },
    {
        id: 30,
        name: "SKATEBOARD",
        indonesian: "Papan luncur",
        level: 3,
        hints: ["Alat olahraga", "Punya 4 roda"],
        image: "assets/images/objects/skateboard.jpg"
    }
];

// Helper function untuk mendapatkan benda berdasarkan level
function getObjectsByLevel(level) {
    return objectsData.filter(obj => obj.level === level);
}

// Helper function untuk mendapatkan benda secara random dari level tertentu
function getRandomObject(level) {
    const objects = getObjectsByLevel(level);
    return objects[Math.floor(Math.random() * objects.length)];
}

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { objectsData, getObjectsByLevel, getRandomObject };
}
