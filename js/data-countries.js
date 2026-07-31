/**
 * Data Negara untuk Game Edukasi
 * Format: nama negara dalam bahasa Inggris dengan negara-negara yang umum dikenal
 */

const countriesData = [
    // Level 1 - Easy (4-6 huruf)
    {
        id: 1,
        name: "JAPAN",
        indonesian: "Jepang",
        level: 1,
        hints: ["Negara matahari terbit", "Terkenal dengan anime dan manga"],
        image: "assets/images/countries/japan.jpg",
        flag: "assets/flags/japan.png"
    },
    {
        id: 2,
        name: "CHINA",
        indonesian: "China",
        level: 1,
        hints: ["Negara terpadat di dunia", "Terkenal dengan Tembok Besar"],
        image: "assets/images/countries/china.jpg",
        flag: "assets/flags/china.png"
    },
    {
        id: 3,
        name: "INDIA",
        indonesian: "India",
        level: 1,
        hints: ["Negara dengan Taj Mahal", "Bollywood berasal dari sini"],
        image: "assets/images/countries/india.jpg",
        flag: "assets/flags/india.png"
    },
    {
        id: 4,
        name: "ITALY",
        indonesian: "Italia",
        level: 1,
        hints: ["Negara pizza dan pasta", "Menara Pisa ada di sini"],
        image: "assets/images/countries/italy.jpg",
        flag: "assets/flags/italy.png"
    },
    {
        id: 5,
        name: "SPAIN",
        indonesian: "Spanyol",
        level: 1,
        hints: ["Negara La Liga", "Bahasa Spanyol berasal dari sini"],
        image: "assets/images/countries/spain.jpg",
        flag: "assets/flags/spain.png"
    },
    {
        id: 6,
        name: "EGYPT",
        indonesian: "Mesir",
        level: 1,
        hints: ["Negara piramida", "Sungai Nil mengalir di sini"],
        image: "assets/images/countries/egypt.jpg",
        flag: "assets/flags/egypt.png"
    },
    {
        id: 7,
        name: "QATAR",
        indonesian: "Qatar",
        level: 1,
        hints: ["Tuan rumah Piala Dunia 2022", "Negara kaya di Timur Tengah"],
        image: "assets/images/countries/qatar.jpg",
        flag: "assets/flags/qatar.png"
    },
    {
        id: 8,
        name: "CHILE",
        indonesian: "Chili",
        level: 1,
        hints: ["Negara panjang di Amerika Selatan", "Berbatasan dengan Pasifik"],
        image: "assets/images/countries/chile.jpg",
        flag: "assets/flags/chile.png"
    },
    {
        id: 9,
        name: "PERU",
        indonesian: "Peru",
        level: 1,
        hints: ["Machu Picchu ada di sini", "Negara di Amerika Selatan"],
        image: "assets/images/countries/peru.jpg",
        flag: "assets/flags/peru.png"
    },
    {
        id: 10,
        name: "CUBA",
        indonesian: "Kuba",
        level: 1,
        hints: ["Negara pulau di Karibia", "Terkenal dengan cerutu"],
        image: "assets/images/countries/cuba.jpg",
        flag: "assets/flags/cuba.png"
    },

    // Level 2 - Medium (7-9 huruf)
    {
        id: 11,
        name: "THAILAND",
        indonesian: "Thailand",
        level: 2,
        hints: ["Negeri Gajah Putih", "Bangkok adalah ibukotanya"],
        image: "assets/images/countries/thailand.jpg",
        flag: "assets/flags/thailand.png"
    },
    {
        id: 12,
        name: "MALAYSIA",
        indonesian: "Malaysia",
        level: 2,
        hints: ["Negara tetangga Indonesia", "Twin Tower Petronas ada di sini"],
        image: "assets/images/countries/malaysia.jpg",
        flag: "assets/flags/malaysia.png"
    },
    {
        id: 13,
        name: "VIETNAM",
        indonesian: "Vietnam",
        level: 2,
        hints: ["Negara di Asia Tenggara", "Hanoi adalah ibukotanya"],
        image: "assets/images/countries/vietnam.jpg",
        flag: "assets/flags/vietnam.png"
    },
    {
        id: 14,
        name: "GERMANY",
        indonesian: "Jerman",
        level: 2,
        hints: ["Negara di Eropa", "Bayern Munich dari negara ini"],
        image: "assets/images/countries/germany.jpg",
        flag: "assets/flags/germany.png"
    },
    {
        id: 15,
        name: "ENGLAND",
        indonesian: "Inggris",
        level: 2,
        hints: ["Bahasa Inggris berasal dari sini", "Big Ben ada di London"],
        image: "assets/images/countries/england.jpg",
        flag: "assets/flags/england.png"
    },
    {
        id: 16,
        name: "BELGIUM",
        indonesian: "Belgia",
        level: 2,
        hints: ["Negara cokelat terkenal", "Brussels adalah ibukotanya"],
        image: "assets/images/countries/belgium.jpg",
        flag: "assets/flags/belgium.png"
    },
    {
        id: 17,
        name: "DENMARK",
        indonesian: "Denmark",
        level: 2,
        hints: ["Negara LEGO", "Negara paling bahagia"],
        image: "assets/images/countries/denmark.jpg",
        flag: "assets/flags/denmark.png"
    },
    {
        id: 18,
        name: "CROATIA",
        indonesian: "Kroasia",
        level: 2,
        hints: ["Runner up Piala Dunia 2018", "Negara di Eropa Timur"],
        image: "assets/images/countries/croatia.jpg",
        flag: "assets/flags/croatia.png"
    },
    {
        id: 19,
        name: "MOROCCO",
        indonesian: "Maroko",
        level: 2,
        hints: ["Negara di Afrika Utara", "Semifinalis Piala Dunia 2022"],
        image: "assets/images/countries/morocco.jpg",
        flag: "assets/flags/morocco.png"
    },
    {
        id: 20,
        name: "UKRAINE",
        indonesian: "Ukraina",
        level: 2,
        hints: ["Negara di Eropa Timur", "Kyiv adalah ibukotanya"],
        image: "assets/images/countries/ukraine.jpg",
        flag: "assets/flags/ukraine.png"
    },

    // Level 3 - Hard (10+ huruf)
    {
        id: 21,
        name: "INDONESIA",
        indonesian: "Indonesia",
        level: 3,
        hints: ["Negara kepulauan terbesar", "Jakarta adalah ibukotanya"],
        image: "assets/images/countries/indonesia.jpg",
        flag: "assets/flags/indonesia.png"
    },
    {
        id: 22,
        name: "AUSTRALIA",
        indonesian: "Australia",
        level: 3,
        hints: ["Negara kanguru", "Sydney Opera House ada di sini"],
        image: "assets/images/countries/australia.jpg",
        flag: "assets/flags/australia.png"
    },
    {
        id: 23,
        name: "SINGAPORE",
        indonesian: "Singapura",
        level: 3,
        hints: ["Negara singa", "Merlion adalah ikonnya"],
        image: "assets/images/countries/singapore.jpg",
        flag: "assets/flags/singapore.png"
    },
    {
        id: 24,
        name: "PHILIPPINES",
        indonesian: "Filipina",
        level: 3,
        hints: ["Negara dengan 7000+ pulau", "Manila adalah ibukotanya"],
        image: "assets/images/countries/philippines.jpg",
        flag: "assets/flags/philippines.png"
    },
    {
        id: 25,
        name: "BANGLADESH",
        indonesian: "Bangladesh",
        level: 3,
        hints: ["Negara di Asia Selatan", "Dhaka adalah ibukotanya"],
        image: "assets/images/countries/bangladesh.jpg",
        flag: "assets/flags/bangladesh.png"
    },
    {
        id: 26,
        name: "ARGENTINA",
        indonesian: "Argentina",
        level: 3,
        hints: ["Juara Piala Dunia 2022", "Lionel Messi berasal dari sini"],
        image: "assets/images/countries/argentina.jpg",
        flag: "assets/flags/argentina.png"
    },
    {
        id: 27,
        name: "NETHERLANDS",
        indonesian: "Belanda",
        level: 3,
        hints: ["Negara kincir angin", "Amsterdam adalah ibukotanya"],
        image: "assets/images/countries/netherlands.jpg",
        flag: "assets/flags/netherlands.png"
    },
    {
        id: 28,
        name: "PORTUGAL",
        indonesian: "Portugal",
        level: 3,
        hints: ["Cristiano Ronaldo dari sini", "Lisbon adalah ibukotanya"],
        image: "assets/images/countries/portugal.jpg",
        flag: "assets/flags/portugal.png"
    },
    {
        id: 29,
        name: "SWITZERLAND",
        indonesian: "Swiss",
        level: 3,
        hints: ["Negara cokelat dan jam", "Negara netral di Eropa"],
        image: "assets/images/countries/switzerland.jpg",
        flag: "assets/flags/switzerland.png"
    },
    {
        id: 30,
        name: "MADAGASCAR",
        indonesian: "Madagaskar",
        level: 3,
        hints: ["Pulau besar di Afrika", "Terkenal dengan lemur"],
        image: "assets/images/countries/madagascar.jpg",
        flag: "assets/flags/madagascar.png"
    }
];

// Helper function untuk mendapatkan negara berdasarkan level
function getCountriesByLevel(level) {
    return countriesData.filter(country => country.level === level);
}

// Helper function untuk mendapatkan negara secara random dari level tertentu
function getRandomCountry(level) {
    const countries = getCountriesByLevel(level);
    return countries[Math.floor(Math.random() * countries.length)];
}

// Helper function untuk generate huruf acak dari nama negara
function generateScrambledLetters(countryName) {
    const letters = countryName.split('');
    // Fisher-Yates shuffle algorithm
    for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    return letters;
}

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { countriesData, getCountriesByLevel, getRandomCountry, generateScrambledLetters };
}
