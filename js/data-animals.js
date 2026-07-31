/**
 * Data Hewan untuk Game Edukasi
 * Format: nama hewan dalam bahasa Inggris
 */

const animalsData = [
    // Level 1 - Easy (3-5 huruf)
    {
        id: 1,
        name: "CAT",
        indonesian: "Kucing",
        level: 1,
        hints: ["Hewan peliharaan", "Suka mengeong"],
        image: "assets/images/animals/cat.jpg"
    },
    {
        id: 2,
        name: "DOG",
        indonesian: "Anjing",
        level: 1,
        hints: ["Sahabat manusia", "Suka menggonggong"],
        image: "assets/images/animals/dog.jpg"
    },
    {
        id: 3,
        name: "BIRD",
        indonesian: "Burung",
        level: 1,
        hints: ["Bisa terbang", "Punya sayap"],
        image: "assets/images/animals/bird.jpg"
    },
    {
        id: 4,
        name: "FISH",
        indonesian: "Ikan",
        level: 1,
        hints: ["Hidup di air", "Bernapas dengan insang"],
        image: "assets/images/animals/fish.jpg"
    },
    {
        id: 5,
        name: "LION",
        indonesian: "Singa",
        level: 1,
        hints: ["Raja hutan", "Punya surai"],
        image: "assets/images/animals/lion.jpg"
    },
    {
        id: 6,
        name: "BEAR",
        indonesian: "Beruang",
        level: 1,
        hints: ["Hewan besar berbulu", "Suka madu"],
        image: "assets/images/animals/bear.jpg"
    },
    {
        id: 7,
        name: "DUCK",
        indonesian: "Bebek",
        level: 1,
        hints: ["Hidup di air", "Bersuara kwek-kwek"],
        image: "assets/images/animals/duck.jpg"
    },
    {
        id: 8,
        name: "FROG",
        indonesian: "Katak",
        level: 1,
        hints: ["Amfibi", "Suka melompat"],
        image: "assets/images/animals/frog.jpg"
    },
    {
        id: 9,
        name: "GOAT",
        indonesian: "Kambing",
        level: 1,
        hints: ["Punya tanduk", "Suka makan rumput"],
        image: "assets/images/animals/goat.jpg"
    },
    {
        id: 10,
        name: "WOLF",
        indonesian: "Serigala",
        level: 1,
        hints: ["Hidup berkelompok", "Melolong di malam hari"],
        image: "assets/images/animals/wolf.jpg"
    },

    // Level 2 - Medium (6-8 huruf)
    {
        id: 11,
        name: "MONKEY",
        indonesian: "Monyet",
        level: 2,
        hints: ["Suka pisang", "Hidup di pohon"],
        image: "assets/images/animals/monkey.jpg"
    },
    {
        id: 12,
        name: "RABBIT",
        indonesian: "Kelinci",
        level: 2,
        hints: ["Telinga panjang", "Suka wortel"],
        image: "assets/images/animals/rabbit.jpg"
    },
    {
        id: 13,
        name: "TIGER",
        indonesian: "Harimau",
        level: 2,
        hints: ["Kucing besar", "Punya garis-garis"],
        image: "assets/images/animals/tiger.jpg"
    },
    {
        id: 14,
        name: "ZEBRA",
        indonesian: "Zebra",
        level: 2,
        hints: ["Seperti kuda", "Hitam putih bergaris"],
        image: "assets/images/animals/zebra.jpg"
    },
    {
        id: 15,
        name: "PANDA",
        indonesian: "Panda",
        level: 2,
        hints: ["Hitam putih", "Dari China"],
        image: "assets/images/animals/panda.jpg"
    },
    {
        id: 16,
        name: "CHICKEN",
        indonesian: "Ayam",
        level: 2,
        hints: ["Berkokok pagi hari", "Bertelur"],
        image: "assets/images/animals/chicken.jpg"
    },
    {
        id: 17,
        name: "DOLPHIN",
        indonesian: "Lumba-lumba",
        level: 2,
        hints: ["Mamalia laut", "Sangat cerdas"],
        image: "assets/images/animals/dolphin.jpg"
    },
    {
        id: 18,
        name: "PENGUIN",
        indonesian: "Pinguin",
        level: 2,
        hints: ["Burung yang tidak bisa terbang", "Hidup di Antartika"],
        image: "assets/images/animals/penguin.jpg"
    },
    {
        id: 19,
        name: "GIRAFFE",
        indonesian: "Jerapah",
        level: 2,
        hints: ["Leher panjang", "Hewan tertinggi"],
        image: "assets/images/animals/giraffe.jpg"
    },
    {
        id: 20,
        name: "TURTLE",
        indonesian: "Kura-kura",
        level: 2,
        hints: ["Punya cangkang", "Bergerak lambat"],
        image: "assets/images/animals/turtle.jpg"
    },

    // Level 3 - Hard (9+ huruf)
    {
        id: 21,
        name: "ELEPHANT",
        indonesian: "Gajah",
        level: 3,
        hints: ["Hewan terbesar di darat", "Punya belalai"],
        image: "assets/images/animals/elephant.jpg"
    },
    {
        id: 22,
        name: "BUTTERFLY",
        indonesian: "Kupu-kupu",
        level: 3,
        hints: ["Serangga cantik", "Punya sayap berwarna"],
        image: "assets/images/animals/butterfly.jpg"
    },
    {
        id: 23,
        name: "CROCODILE",
        indonesian: "Buaya",
        level: 3,
        hints: ["Reptil besar", "Hidup di sungai"],
        image: "assets/images/animals/crocodile.jpg"
    },
    {
        id: 24,
        name: "KANGAROO",
        indonesian: "Kanguru",
        level: 3,
        hints: ["Hewan dari Australia", "Melompat dengan kaki belakang"],
        image: "assets/images/animals/kangaroo.jpg"
    },
    {
        id: 25,
        name: "OCTOPUS",
        indonesian: "Gurita",
        level: 3,
        hints: ["Hewan laut", "Punya 8 kaki"],
        image: "assets/images/animals/octopus.jpg"
    },
    {
        id: 26,
        name: "CHEETAH",
        indonesian: "Cheetah",
        level: 3,
        hints: ["Hewan tercepat", "Kucing besar"],
        image: "assets/images/animals/cheetah.jpg"
    },
    {
        id: 27,
        name: "DRAGONFLY",
        indonesian: "Capung",
        level: 3,
        hints: ["Serangga terbang", "Punya 4 sayap"],
        image: "assets/images/animals/dragonfly.jpg"
    },
    {
        id: 28,
        name: "SCORPION",
        indonesian: "Kalajengking",
        level: 3,
        hints: ["Hewan beracun", "Punya ekor mematikan"],
        image: "assets/images/animals/scorpion.jpg"
    },
    {
        id: 29,
        name: "PEACOCK",
        indonesian: "Merak",
        level: 3,
        hints: ["Burung cantik", "Bulu ekor indah"],
        image: "assets/images/animals/peacock.jpg"
    },
    {
        id: 30,
        name: "RHINOCEROS",
        indonesian: "Badak",
        level: 3,
        hints: ["Hewan besar", "Punya cula di hidung"],
        image: "assets/images/animals/rhinoceros.jpg"
    }
];

// Helper function untuk mendapatkan hewan berdasarkan level
function getAnimalsByLevel(level) {
    return animalsData.filter(animal => animal.level === level);
}

// Helper function untuk mendapatkan hewan secara random dari level tertentu
function getRandomAnimal(level) {
    const animals = getAnimalsByLevel(level);
    return animals[Math.floor(Math.random() * animals.length)];
}

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { animalsData, getAnimalsByLevel, getRandomAnimal };
}
