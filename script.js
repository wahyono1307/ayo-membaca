function angkaIndonesia(n) {
  const dasar = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"];
  if (n === 10) return "sepuluh";
  if (n === 11) return "sebelas";
  if (n === 100) return "seratus";
  if (n < 10) return dasar[n];
  if (n < 20) return `${dasar[n - 10]} belas`;
  if (n < 100) {
    const puluhan = ["", "", "dua puluh", "tiga puluh", "empat puluh", "lima puluh", "enam puluh", "tujuh puluh", "delapan puluh", "sembilan puluh"];
    const satuan = n % 10;
    return satuan ? `${puluhan[Math.floor(n / 10)]} ${dasar[satuan]}` : puluhan[Math.floor(n / 10)];
  }
  return "";
}

const angkaLessons = Array.from({ length: 100 }, (_, index) => {
  const number = index + 1;
  const candidates = new Set([number, number > 1 ? number - 1 : number + 1, number < 100 ? number + 1 : number - 1]);
  return {
    text: String(number),
    speak: angkaIndonesia(number),
    choices: shuffle([...candidates].map(String))
  };
});

function makeVocabularyLessons(entries) {
  return entries.map(([text, speak, emoji, meaning], index) => {
    const distractors = [entries[(index + 1) % entries.length][0], entries[(index + 2) % entries.length][0]];
    return { text, speak, emoji, meaning, choices: [text, ...distractors] };
  });
}

const englishAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((text, index, letters) => ({
  text,
  speak: text,
  choices: [...new Set([
    text,
    letters[(index - 1 + letters.length) % letters.length],
    letters[(index + 1) % letters.length]
  ])]
}));

const englishWords = makeVocabularyLessons([
  ["cat", "cat", "🐱", "hewan kecil yang mengeong"],
  ["dog", "dog", "🐶", "hewan yang menggonggong"],
  ["sun", "sun", "☀️", "matahari"],
  ["book", "book", "📚", "buku untuk dibaca"],
  ["apple", "apple", "🍎", "buah apel"],
  ["ball", "ball", "⚽", "bola untuk bermain"],
  ["fish", "fish", "🐟", "ikan yang hidup di air"],
  ["tree", "tree", "🌳", "pohon yang rindang"],
  ["bird", "bird", "🐦", "hewan yang bisa terbang"],
  ["house", "house", "🏠", "rumah tempat tinggal"],
  ["car", "car", "🚗", "mobil untuk bepergian"],
  ["bus", "bus", "🚌", "bus untuk banyak penumpang"],
  ["cup", "cup", "🥤", "cangkir untuk minum"],
  ["chair", "chair", "🪑", "kursi untuk duduk"],
  ["table", "table", "🪵", "meja untuk meletakkan barang"],
  ["door", "door", "🚪", "pintu untuk masuk dan keluar"],
  ["window", "window", "🪟", "jendela untuk melihat keluar"],
  ["school", "school", "🏫", "sekolah tempat belajar"],
  ["teacher", "teacher", "🧑‍🏫", "guru yang mengajar"],
  ["student", "student", "🧑‍🎓", "murid yang belajar"],
  ["mother", "mother", "👩", "ibu dalam keluarga"],
  ["father", "father", "👨", "ayah dalam keluarga"],
  ["brother", "brother", "👦", "saudara laki-laki"],
  ["sister", "sister", "👧", "saudara perempuan"],
  ["water", "water", "💧", "air untuk diminum"],
  ["milk", "milk", "🥛", "susu untuk diminum"],
  ["bread", "bread", "🍞", "roti untuk dimakan"],
  ["rice", "rice", "🍚", "nasi untuk dimakan"],
  ["egg", "egg", "🥚", "telur dari ayam"],
  ["banana", "banana", "🍌", "buah pisang"],
  ["orange", "orange", "🍊", "buah jeruk"],
  ["flower", "flower", "🌼", "bunga yang harum"],
  ["star", "star", "⭐", "bintang di langit"],
  ["moon", "moon", "🌙", "bulan yang terlihat malam hari"],
  ["cloud", "cloud", "☁️", "awan di langit"],
  ["rain", "rain", "🌧️", "air yang turun dari awan"],
  ["shoe", "shoe", "👟", "alas kaki untuk berjalan"],
  ["shirt", "shirt", "👕", "baju untuk badan"],
  ["hat", "hat", "🧢", "penutup kepala"],
  ["bag", "bag", "🎒", "tas untuk membawa barang"],
  ["pencil", "pencil", "✏️", "pensil untuk menulis"],
  ["pen", "pen", "🖊️", "pulpen untuk menulis"],
  ["clock", "clock", "⏰", "jam untuk melihat waktu"],
  ["bed", "bed", "🛏️", "tempat untuk tidur"],
  ["hand", "hand", "✋", "bagian tubuh untuk memegang"],
  ["foot", "foot", "🦶", "bagian tubuh untuk melangkah"],
  ["nose", "nose", "👃", "bagian wajah untuk mencium"],
  ["eye", "eye", "👁️", "bagian wajah untuk melihat"],
  ["ear", "ear", "👂", "bagian wajah untuk mendengar"],
  ["mouth", "mouth", "👄", "bagian wajah untuk berbicara"]
]);

const arabicWords = makeVocabularyLessons([
  ["بَيْتٌ", "بَيْتٌ", "🏠", "rumah"],
  ["كِتَابٌ", "كِتَابٌ", "📚", "buku"],
  ["قَلَمٌ", "قَلَمٌ", "✏️", "pena"],
  ["مَدْرَسَةٌ", "مَدْرَسَةٌ", "🏫", "sekolah"],
  ["مُعَلِّمٌ", "مُعَلِّمٌ", "🧑‍🏫", "guru laki-laki"],
  ["تِلْمِيذٌ", "تِلْمِيذٌ", "🧑‍🎓", "murid laki-laki"],
  ["وَلَدٌ", "وَلَدٌ", "👦", "anak laki-laki"],
  ["بِنْتٌ", "بِنْتٌ", "👧", "anak perempuan"],
  ["أُمٌّ", "أُمٌّ", "👩", "ibu"],
  ["أَبٌ", "أَبٌ", "👨", "ayah"],
  ["أَخٌ", "أَخٌ", "👦", "saudara laki-laki"],
  ["أُخْتٌ", "أُخْتٌ", "👧", "saudara perempuan"],
  ["مَاءٌ", "مَاءٌ", "💧", "air"],
  ["لَبَنٌ", "لَبَنٌ", "🥛", "susu"],
  ["خُبْزٌ", "خُبْزٌ", "🍞", "roti"],
  ["أَرُزٌّ", "أَرُزٌّ", "🍚", "nasi"],
  ["تُفَّاحَةٌ", "تُفَّاحَةٌ", "🍎", "buah apel"],
  ["مَوْزَةٌ", "مَوْزَةٌ", "🍌", "buah pisang"],
  ["بُرْتُقَالَةٌ", "بُرْتُقَالَةٌ", "🍊", "buah jeruk"],
  ["سَمَكَةٌ", "سَمَكَةٌ", "🐟", "ikan"],
  ["قِطَّةٌ", "قِطَّةٌ", "🐱", "kucing"],
  ["كَلْبٌ", "كَلْبٌ", "🐶", "anjing"],
  ["طَائِرٌ", "طَائِرٌ", "🐦", "burung"],
  ["حِصَانٌ", "حِصَانٌ", "🐴", "kuda"],
  ["بَقَرَةٌ", "بَقَرَةٌ", "🐄", "sapi"],
  ["شَجَرَةٌ", "شَجَرَةٌ", "🌳", "pohon"],
  ["زَهْرَةٌ", "زَهْرَةٌ", "🌼", "bunga"],
  ["شَمْسٌ", "شَمْسٌ", "☀️", "matahari"],
  ["قَمَرٌ", "قَمَرٌ", "🌙", "bulan"],
  ["نَجْمَةٌ", "نَجْمَةٌ", "⭐", "bintang"],
  ["سَحَابَةٌ", "سَحَابَةٌ", "☁️", "awan"],
  ["مَطَرٌ", "مَطَرٌ", "🌧️", "hujan"],
  ["بَابٌ", "بَابٌ", "🚪", "pintu"],
  ["نَافِذَةٌ", "نَافِذَةٌ", "🪟", "jendela"],
  ["كُرْسِيٌّ", "كُرْسِيٌّ", "🪑", "kursi"],
  ["طَاوِلَةٌ", "طَاوِلَةٌ", "🪵", "meja"],
  ["سَيَّارَةٌ", "سَيَّارَةٌ", "🚗", "mobil"],
  ["حَافِلَةٌ", "حَافِلَةٌ", "🚌", "bus"],
  ["حَقِيبَةٌ", "حَقِيبَةٌ", "🎒", "tas"],
  ["حِذَاءٌ", "حِذَاءٌ", "👟", "sepatu"],
  ["قَمِيصٌ", "قَمِيصٌ", "👕", "baju"],
  ["سَرِيرٌ", "سَرِيرٌ", "🛏️", "tempat tidur"],
  ["يَدٌ", "يَدٌ", "✋", "tangan"],
  ["قَدَمٌ", "قَدَمٌ", "🦶", "kaki"],
  ["عَيْنٌ", "عَيْنٌ", "👁️", "mata"],
  ["أُذُنٌ", "أُذُنٌ", "👂", "telinga"],
  ["أَنْفٌ", "أَنْفٌ", "👃", "hidung"],
  ["فَمٌ", "فَمٌ", "👄", "mulut"],
  ["سَاعَةٌ", "سَاعَةٌ", "⏰", "jam"],
  ["مِفْتَاحٌ", "مِفْتَاحٌ", "🔑", "kunci"]
]).map((lesson, index) => ({ ...lesson, audio: `audio/ar/word-${String(index + 1).padStart(2, "0")}.wav` }));

const indonesianWords = makeVocabularyLessons([
  ["baca", "baca", "📖", "kegiatan melihat dan memahami tulisan"],
  ["mata", "mata", "👀", "bagian tubuh untuk melihat"],
  ["kuda", "kuda", "🐴", "hewan yang dapat ditunggangi"],
  ["bola", "bola", "⚽", "benda bulat untuk bermain"],
  ["sapi", "sapi", "🐄", "hewan ternak yang menghasilkan susu"],
  ["buku", "buku", "📚", "kumpulan halaman untuk dibaca"],
  ["rumah", "rumah", "🏠", "tempat untuk tinggal"],
  ["sekolah", "sekolah", "🏫", "tempat untuk belajar"],
  ["kucing", "kucing", "🐱", "hewan yang suka mengeong"],
  ["anjing", "anjing", "🐶", "hewan yang suka menggonggong"],
  ["ikan", "ikan", "🐟", "hewan yang hidup di air"],
  ["burung", "burung", "🐦", "hewan yang memiliki sayap"],
  ["ayam", "ayam", "🐔", "unggas yang bertelur"],
  ["bebek", "bebek", "🦆", "unggas yang pandai berenang"],
  ["gajah", "gajah", "🐘", "hewan besar yang memiliki belalai"],
  ["kelinci", "kelinci", "🐰", "hewan bertelinga panjang"],
  ["monyet", "monyet", "🐵", "hewan yang pandai memanjat"],
  ["apel", "apel", "🍎", "buah yang biasanya berwarna merah"],
  ["pisang", "pisang", "🍌", "buah berkulit kuning"],
  ["jeruk", "jeruk", "🍊", "buah bulat dengan rasa segar"],
  ["mangga", "mangga", "🥭", "buah manis dengan biji besar"],
  ["semangka", "semangka", "🍉", "buah besar dengan daging merah"],
  ["anggur", "anggur", "🍇", "buah kecil yang tumbuh bergerombol"],
  ["nanas", "nanas", "🍍", "buah berkulit kasar dan bermahkota"],
  ["roti", "roti", "🍞", "makanan yang dibuat dari tepung"],
  ["nasi", "nasi", "🍚", "beras yang sudah dimasak"],
  ["susu", "susu", "🥛", "minuman putih yang bergizi"],
  ["telur", "telur", "🥚", "bahan makanan dari ayam"],
  ["air", "air", "💧", "cairan untuk diminum"],
  ["bunga", "bunga", "🌼", "bagian tumbuhan yang indah"],
  ["pohon", "pohon", "🌳", "tumbuhan besar yang memiliki batang"],
  ["daun", "daun", "🍃", "bagian tumbuhan yang biasanya berwarna hijau"],
  ["matahari", "matahari", "☀️", "benda langit yang memberi cahaya siang"],
  ["bulan", "bulan", "🌙", "benda langit yang tampak pada malam hari"],
  ["bintang", "bintang", "⭐", "benda bercahaya di langit malam"],
  ["awan", "awan", "☁️", "kumpulan uap air di langit"],
  ["hujan", "hujan", "🌧️", "air yang jatuh dari langit"],
  ["mobil", "mobil", "🚗", "kendaraan beroda empat"],
  ["sepeda", "sepeda", "🚲", "kendaraan yang dikayuh"],
  ["bus", "bus", "🚌", "kendaraan besar untuk penumpang"],
  ["kapal", "kapal", "🚢", "kendaraan yang berjalan di air"],
  ["pesawat", "pesawat", "✈️", "kendaraan yang terbang di udara"],
  ["kursi", "kursi", "🪑", "benda untuk duduk"],
  ["meja", "meja", "🪵", "perabot untuk meletakkan barang"],
  ["pintu", "pintu", "🚪", "bagian untuk masuk dan keluar"],
  ["jendela", "jendela", "🪟", "bagian rumah untuk melihat ke luar"],
  ["tas", "tas", "🎒", "wadah untuk membawa barang"],
  ["sepatu", "sepatu", "👟", "alas kaki untuk berjalan"],
  ["baju", "baju", "👕", "pakaian untuk badan"],
  ["topi", "topi", "🧢", "penutup kepala"],
  ["jam", "jam", "⏰", "alat untuk melihat waktu"]
]);

const englishSentences = [
  { text: "I see a cat.", speak: "I see a cat.", choices: ["I see a cat.", "I see a dog.", "I see a hat."] },
  { text: "The sun is hot.", speak: "The sun is hot.", choices: ["The sun is hot.", "The sky is blue.", "The day is long."] },
  { text: "This is my book.", speak: "This is my book.", choices: ["This is my bag.", "This is my book.", "That is my book."] },
  { text: "I like apples.", speak: "I like apples.", choices: ["I like apples.", "I like oranges.", "I eat apples."] },
  { text: "The dog can run.", speak: "The dog can run.", choices: ["The cat can run.", "The dog can run.", "The dog can hop."] },
  { text: "A bird can fly.", speak: "A bird can fly.", choices: ["A bird can fly.", "A fish can swim.", "A bird can sing."] },
  { text: "We play together.", speak: "We play together.", choices: ["We read together.", "We play together.", "We eat together."] },
  { text: "I can read.", speak: "I can read.", choices: ["I can read.", "I can write.", "I can sing."] }
];

const hijaiyahLessons = [
  ["ا", "Alif", "أَلِف"],
  ["ب", "Ba", "بَاء"],
  ["ت", "Ta", "تَاء"],
  ["ث", "Tsa", "ثَاء"],
  ["ج", "Jim", "جِيم"],
  ["ح", "Ha (tebal)", "حَاء"],
  ["خ", "Kha", "خَاء"],
  ["د", "Dal", "دَال"],
  ["ذ", "Dzal", "ذَال"],
  ["ر", "Ra", "رَاء"],
  ["ز", "Zai", "زَاي"],
  ["س", "Sin", "سِين"],
  ["ش", "Syin", "شِين"],
  ["ص", "Shad", "صَاد"],
  ["ض", "Dhad", "ضَاد"],
  ["ط", "Tha", "طَاء"],
  ["ظ", "Zha", "ظَاء"],
  ["ع", "Ain", "عَيْن"],
  ["غ", "Ghain", "غَيْن"],
  ["ف", "Fa", "فَاء"],
  ["ق", "Qaf", "قَاف"],
  ["ك", "Kaf", "كَاف"],
  ["ل", "Lam", "لَام"],
  ["م", "Mim", "مِيم"],
  ["ن", "Nun", "نُون"],
  ["ه", "Ha", "هَاء"],
  ["و", "Wau", "وَاو"],
  ["ء", "Hamzah", "هَمْزَة"],
  ["ي", "Ya", "يَاء"]
].map(([text, name, speak], index, letters) => ({
  text,
  name,
  speak,
  audio: `audio/ar/letter-${String(index + 1).padStart(2, "0")}.wav`,
  choices: [...new Set([
    text,
    letters[(index - 1 + letters.length) % letters.length][0],
    letters[(index + 1) % letters.length][0]
  ])]
}));

const lessons = {
  hijaiyah: hijaiyahLessons,
  arabicWords,
  englishAlphabet,
  englishWords,
  englishSentences,
  abjad: [
    { text: "A", speak: "A", choices: ["A", "B", "C"] },
    { text: "B", speak: "B", choices: ["D", "B", "P"] },
    { text: "C", speak: "C", choices: ["G", "C", "S"] },
    { text: "D", speak: "D", choices: ["D", "O", "B"] },
    { text: "E", speak: "E", choices: ["F", "E", "I"] },
    { text: "F", speak: "F", choices: ["T", "V", "F"] },
    { text: "G", speak: "G", choices: ["G", "C", "J"] },
    { text: "H", speak: "H", choices: ["N", "H", "M"] },
    { text: "I", speak: "I", choices: ["I", "L", "T"] },
    { text: "J", speak: "J", choices: ["J", "G", "Y"] },
    { text: "K", speak: "K", choices: ["X", "K", "R"] },
    { text: "L", speak: "L", choices: ["I", "L", "T"] },
    { text: "M", speak: "M", choices: ["M", "N", "W"] },
    { text: "N", speak: "N", choices: ["H", "M", "N"] },
    { text: "O", speak: "O", choices: ["C", "Q", "O"] },
    { text: "P", speak: "P", choices: ["P", "R", "B"] },
    { text: "Q", speak: "Kyu", choices: ["G", "Q", "O"] },
    { text: "R", speak: "R", choices: ["R", "P", "K"] },
    { text: "S", speak: "S", choices: ["S", "C", "Z"] },
    { text: "T", speak: "T", choices: ["L", "T", "I"] },
    { text: "U", speak: "U", choices: ["V", "U", "Y"] },
    { text: "V", speak: "V", choices: ["F", "V", "W"] },
    { text: "W", speak: "W", choices: ["M", "W", "V"] },
    { text: "X", speak: "X", choices: ["X", "K", "Y"] },
    { text: "Y", speak: "Y", choices: ["Y", "J", "V"] },
    { text: "Z", speak: "Z", choices: ["Z", "S", "X"] }
  ],
  suku: [
    { text: "ba - bi - bu", speak: "ba bi bu", choices: ["ba - bi - bu", "da - di - du", "ma - mi - mu"] },
    { text: "ca - ci - cu", speak: "cha chi chu", choices: ["ga - gi - gu", "ca - ci - cu", "ja - ji - ju"] },
    { text: "da - di - du", speak: "da di du", choices: ["da - di - du", "na - ni - nu", "ta - ti - tu"] },
    { text: "ka - ki - ku", speak: "ka ki ku", choices: ["pa - pi - pu", "ka - ki - ku", "sa - si - su"] },
    { text: "ma - mi - mu", speak: "ma mi mu", choices: ["ha - hi - hu", "la - li - lu", "ma - mi - mu"] },
    { text: "na - ni - nu", speak: "na ni nu", choices: ["ra - ri - ru", "na - ni - nu", "ya - yi - yu"] },
    { text: "pa - pi - pu", speak: "pa pi pu", choices: ["pa - pi - pu", "fa - fi - fu", "wa - wi - wu"] },
    { text: "sa - si - su", speak: "sa si su", choices: ["za - zi - zu", "sa - si - su", "ka - ki - ku"] }
  ],
  kata: indonesianWords,
  kalimat: [
    { text: "Ini bola.", speak: "Ini bola.", choices: ["Ini bola.", "Ini buku.", "Ini meja."] },
    { text: "Ada baju baru.", speak: "Ada baju baru.", choices: ["Ada meja baru.", "Ada baju baru.", "Ada buku baru."] },
    { text: "Saya suka baca.", speak: "Saya suka baca.", choices: ["Saya suka tidur.", "Saya suka makan.", "Saya suka baca."] },
    { text: "Ayam makan pagi.", speak: "Ayam makan pagi.", choices: ["Ayam makan pagi.", "Ayam minum pagi.", "Ayam mandi pagi."] },
    { text: "Mama pergi pasar.", speak: "Mama pergi pasar.", choices: ["Papa pergi pasar.", "Mama pergi kantor.", "Mama pergi pasar."] },
    { text: "Kita bermain bola.", speak: "Kita bermain bola.", choices: ["Kita belajar bola.", "Kita bermain bola.", "Kita makan bola."] },
    { text: "Bunga itu merah.", speak: "Bunga itu merah.", choices: ["Bunga itu putih.", "Bunga itu merah.", "Bunga itu besar."] },
    { text: "Aku bisa membaca.", speak: "Aku bisa membaca.", choices: ["Aku bisa menulis.", "Aku bisa membaca.", "Aku bisa berhitung."] }
  ],
  angka: angkaLessons
};

const languageLevels = {
  indonesia: ["abjad", "suku", "kata", "kalimat", "angka"],
  arab: ["hijaiyah", "arabicWords"],
  english: ["englishAlphabet", "englishWords", "englishSentences"]
};
const languageNames = { indonesia: "Bahasa Indonesia", arab: "Bahasa Arab", english: "Bahasa Inggris" };
const levelNames = {
  hijaiyah: "Huruf Hijaiyah",
  arabicWords: "Kosakata",
  abjad: "Abjad",
  suku: "Suku Kata",
  kata: "Kata",
  kalimat: "Kalimat",
  angka: "Angka",
  englishAlphabet: "Alphabet",
  englishWords: "Words",
  englishSentences: "Sentences"
};
const progressStorageKey = "ayo-membaca-progress-v1";
let currentLanguage = "arab";
let currentLevel = "hijaiyah";
let currentIndex = 0;
let practiceMode = "read";
let score = 0;
let soundEnabled = true;
let hijaiyahView = "single";
let abjadView = "single";
let angkaView = "single";
let gridOrder = "ordered";
let orderedHijaiyah = hijaiyahLessons;
let orderedAbjad = lessons.abjad;
let orderedAngka = angkaLessons;
let orderedEnglishAlphabet = englishAlphabet;
const completedQuestions = new Set();
const missedQuestions = new Set();
let reviewQueue = null;
let reviewPosition = 0;
let speechVoices = [];
let selectedVoice = null;
let currentAudio = null;
const bundledArabicVoiceValue = "bundled-arabic";
let progressStatusMessage = "";

const wordText = document.querySelector("#wordText");
const letterName = document.querySelector("#letterName");
const levelLabel = document.querySelector("#levelLabel");
const progressLabel = document.querySelector("#progressLabel");
const progressBar = document.querySelector("#progressBar");
const answerChoices = document.querySelector("#answerChoices");
const previousButton = document.querySelector("#previousButton");
const nextButton = document.querySelector("#nextButton");
const nextLabel = document.querySelector("#nextLabel");
const scoreElement = document.querySelector("#score");
const soundToggle = document.querySelector("#soundToggle");
const resetProgressButton = document.querySelector("#resetProgressButton");
const celebration = document.querySelector("#celebration");
const abjadViewToggle = document.querySelector("#abjadViewToggle");
const hijaiyahViewToggle = document.querySelector("#hijaiyahViewToggle");
const angkaViewToggle = document.querySelector("#angkaViewToggle");
const gridOrderToggle = document.querySelector("#gridOrderToggle");
const wordWrap = document.querySelector(".word-wrap");
const voiceSelect = document.querySelector("#voiceSelect");
const voiceStatus = document.querySelector("#voiceStatus");
const progressStatus = document.querySelector("#progressStatus");
const masteryLabel = document.querySelector("#masteryLabel");
const reviewButton = document.querySelector("#reviewButton");
const wordIllustration = document.querySelector("#wordIllustration");
const illustrationEmoji = document.querySelector("#illustrationEmoji");
const illustrationCaption = document.querySelector("#illustrationCaption");
const practiceModeToggle = document.querySelector("#practiceModeToggle");
const listenInstruction = document.querySelector("#listenInstruction");
let speechSequenceId = 0;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressStorageKey) || "null");
    if (!saved || typeof saved !== "object") return;

    if (Number.isSafeInteger(saved.score) && saved.score >= 0) score = saved.score;
    if (Object.hasOwn(lessons, saved.currentLevel)) {
      currentLevel = saved.currentLevel;
      if (Number.isSafeInteger(saved.currentIndex)
        && saved.currentIndex >= 0
        && saved.currentIndex < lessons[currentLevel].length) {
        currentIndex = saved.currentIndex;
      }
    }
    currentLanguage = Object.hasOwn(languageLevels, saved.currentLanguage)
      && languageLevels[saved.currentLanguage].includes(currentLevel)
      ? saved.currentLanguage
      : getLanguageForLevel(currentLevel);

    if (Array.isArray(saved.completedQuestions)) {
      loadQuestionKeys(saved.completedQuestions, completedQuestions);
    }
    if (Array.isArray(saved.missedQuestions)) {
      loadQuestionKeys(saved.missedQuestions, missedQuestions);
    }
    if (saved.practiceMode === "listen" || saved.practiceMode === "read") {
      practiceMode = saved.practiceMode;
    }
    if (saved.hijaiyahView === "single" || saved.hijaiyahView === "all") {
      hijaiyahView = saved.hijaiyahView;
    }
    if (saved.gridOrder === "ordered" || saved.gridOrder === "random") {
      setGridOrder(saved.gridOrder);
    }
  } catch {
    progressStatusMessage = "Data kemajuan rusak; kemajuan baru akan disimpan dari awal.";
    progressStatus.textContent = progressStatusMessage;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(progressStorageKey, JSON.stringify({
      score,
      currentLanguage,
      currentLevel,
      currentIndex,
      practiceMode,
      hijaiyahView,
      gridOrder,
      completedQuestions: [...completedQuestions],
      missedQuestions: [...missedQuestions]
    }));
    progressStatus.textContent = progressStatusMessage || "Kemajuan tersimpan di perangkat ini.";
  } catch {
    progressStatus.textContent = "Kemajuan tidak dapat disimpan di browser ini.";
  }
}

function getLanguageForLevel(level) {
  return Object.keys(languageLevels).find((language) => languageLevels[language].includes(level)) || "arab";
}

function loadQuestionKeys(keys, destination) {
  keys.forEach((questionKey) => {
    if (typeof questionKey !== "string") return;
    const [modeOrLevel, levelOrIndex, indexText, extra] = questionKey.split(":");
    const hasMode = modeOrLevel === "read" || modeOrLevel === "listen";
    const mode = hasMode ? modeOrLevel : "read";
    const level = hasMode ? levelOrIndex : modeOrLevel;
    const savedIndex = hasMode ? indexText : levelOrIndex;
    const index = Number(savedIndex);
    if (!extra && Object.hasOwn(lessons, level)
      && Number.isSafeInteger(index)
      && index >= 0
      && index < lessons[level].length) {
      destination.add(`${mode}:${level}:${index}`);
    }
  });
}

function speak(text, audioPath) {
  if (!soundEnabled) return;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  currentAudio?.pause();
  currentAudio = null;

  const language = { arab: "ar-SA", indonesia: "id-ID", english: "en-US" }[currentLanguage];
  const languagePrefix = language.slice(0, 2);
  const languageVoice = speechVoices.find((voice) => voice.lang.toLowerCase().startsWith(languagePrefix));
  const voice = selectedVoice?.lang.toLowerCase().startsWith(languagePrefix)
    ? selectedVoice
    : languageVoice;
  const hasArabicVoice = speechVoices.some((speechVoice) => speechVoice.lang.toLowerCase().startsWith("ar"));
  if (currentLanguage === "arab" && audioPath
    && (voiceSelect.value === bundledArabicVoiceValue || !hasArabicVoice)) {
    const audio = new Audio(audioPath);
    currentAudio = audio;
    audio.addEventListener("ended", () => {
      if (currentAudio === audio) currentAudio = null;
    }, { once: true });
    audio.addEventListener("error", () => {
      voiceStatus.textContent = "Audio Arab bawaan aplikasi gagal diputar.";
    }, { once: true });
    audio.play().catch(() => {
      voiceStatus.textContent = "Audio Arab bawaan aplikasi gagal diputar.";
    });
    return;
  }
  if (!("speechSynthesis" in window)) return;

  const isSyllableLesson = currentLevel === "suku" && text.trim().split(/\s+/).length > 1;
  const parts = isSyllableLesson ? text.trim().split(/\s+/) : [text];
  const sequenceId = ++speechSequenceId;
  let partIndex = 0;

  function speakNextPart() {
    if (sequenceId !== speechSequenceId || partIndex >= parts.length) return;

    const utterance = new SpeechSynthesisUtterance(parts[partIndex]);
    utterance.lang = language;
    utterance.rate = isSyllableLesson ? 0.68 : 0.78;
    utterance.pitch = 1.08;
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      partIndex += 1;
      if (partIndex < parts.length && sequenceId === speechSequenceId) {
        window.setTimeout(speakNextPart, isSyllableLesson ? 450 : 0);
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  speakNextPart();
}

function loadSpeechVoices() {
  const previousSelection = voiceSelect.value;
  const selectedVoiceURI = selectedVoice?.voiceURI;
  voiceSelect.replaceChildren(new Option("Otomatis", "auto"));
  voiceSelect.add(new Option("Arab (bawaan aplikasi)", bundledArabicVoiceValue));

  if (!("speechSynthesis" in window)) {
    voiceSelect.value = bundledArabicVoiceValue;
    voiceStatus.textContent = "Suara Arab tersedia; suara lain memerlukan dukungan browser.";
    return;
  }

  speechVoices = window.speechSynthesis.getVoices()
    .filter((voice) => /^(id|ar|en)/i.test(voice.lang));

  speechVoices.forEach((voice, index) => {
    voiceSelect.add(new Option(`${voice.name} (${voice.lang})`, String(index)));
  });
  selectedVoice = speechVoices.find((voice) => voice.voiceURI === selectedVoiceURI) || null;
  voiceSelect.value = selectedVoice
    ? String(speechVoices.indexOf(selectedVoice))
    : previousSelection === bundledArabicVoiceValue || !speechVoices.some((voice) => voice.lang.toLowerCase().startsWith("ar"))
      ? bundledArabicVoiceValue
      : "auto";

  updateVoiceStatus();
}

function updateVoiceStatus() {
  if (!("speechSynthesis" in window)) {
    voiceStatus.textContent = currentLanguage === "arab"
      ? "Menggunakan suara Arab bawaan aplikasi."
      : "Browser ini tidak mendukung suara otomatis untuk bahasa ini.";
    return;
  }

  const languagePrefix = { arab: "ar", indonesia: "id", english: "en" }[currentLanguage];
  const languageName = languageNames[currentLanguage];
  const hasVoice = speechVoices.some((voice) => voice.lang.toLowerCase().startsWith(languagePrefix));
  if (currentLanguage === "arab" && (!hasVoice || voiceSelect.value === bundledArabicVoiceValue)) {
    voiceStatus.textContent = "Menggunakan suara Arab bawaan aplikasi.";
    return;
  }
  voiceStatus.textContent = hasVoice
    ? ""
    : `Suara ${languageName} belum tersedia; akan digunakan suara bawaan browser.`;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function renderLevelTabs() {
  const tabs = document.querySelector("#levelTabs");
  const levels = languageLevels[currentLanguage];
  tabs.style.setProperty("--level-count", levels.length);
  tabs.replaceChildren(...levels.map((level) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `level-tab${currentLevel === level ? " active" : ""}`;
    button.dataset.level = level;
    button.textContent = levelNames[level];
    button.setAttribute("aria-pressed", String(currentLevel === level));
    button.addEventListener("click", () => {
      currentLevel = level;
      currentIndex = 0;
      reviewQueue = null;
      reviewPosition = 0;
      render();
    });
    return button;
  }));
}

function render() {
  renderLevelTabs();
  document.querySelectorAll(".language-tab").forEach((tab) => {
    const active = tab.dataset.language === currentLanguage;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  const lessonsForLevel = lessons[currentLevel];
  const lessonIndex = getCurrentIndex();
  const lesson = lessonsForLevel[lessonIndex];
  const levelMisses = getLevelMisses();

  nextLabel.textContent = reviewQueue ? "Berikutnya" : "Selanjutnya";
  const isAlphabet = currentLevel === "abjad" || currentLevel === "englishAlphabet";
  const allGridVisible = (isAlphabet && abjadView === "all")
    || (currentLevel === "hijaiyah" && hijaiyahView === "all")
    || (currentLevel === "angka" && angkaView === "all");
  gridOrderToggle.hidden = !allGridVisible;
  document.querySelectorAll(".grid-order-button").forEach((button) => {
    const active = button.dataset.gridOrder === gridOrder;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  practiceModeToggle.hidden = (isAlphabet && abjadView === "all")
    || (currentLevel === "hijaiyah" && hijaiyahView === "all")
    || (currentLevel === "angka" && angkaView === "all");
  hijaiyahViewToggle.hidden = currentLevel !== "hijaiyah";
  abjadViewToggle.hidden = !isAlphabet;
  abjadViewToggle.setAttribute("aria-label", currentLevel === "englishAlphabet" ? "Mode tampilan alphabet" : "Mode tampilan abjad");
  abjadViewToggle.querySelector('[data-abjad-view="all"]').textContent =
    currentLevel === "englishAlphabet" ? "Semua alphabet" : "Semua abjad";
  angkaViewToggle.hidden = currentLevel !== "angka";
  document.querySelectorAll(".practice-mode-button").forEach((button) => {
    const active = button.dataset.practiceMode === practiceMode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll(".hijaiyah-view-button").forEach((button) => {
    const active = button.dataset.hijaiyahView === hijaiyahView;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateVoiceStatus();
  masteryLabel.textContent = `Dikuasai ${getLevelMastery()} dari ${lessonsForLevel.length}`;
  reviewButton.hidden = levelMisses.length === 0;
  reviewButton.textContent = reviewQueue
    ? `Keluar dari pengulangan (${reviewPosition + 1}/${reviewQueue.length})`
    : `Ulangi soal sulit (${levelMisses.length})`;

  if (isAlphabet && abjadView === "all") {
    renderAllAbjad();
    progressLabel.textContent = "A sampai Z";
    progressBar.style.width = "100%";
    previousButton.disabled = true;
    nextButton.disabled = true;
    wordWrap.hidden = true;
    masteryLabel.textContent = `Dikuasai ${getLevelMastery()} dari ${lessonsForLevel.length}`;
    reviewButton.hidden = true;
    saveProgress();
    return;
  }

  if (currentLevel === "hijaiyah" && hijaiyahView === "all") {
    renderAllHijaiyah();
    progressLabel.textContent = `Semua ${lessons.hijaiyah.length} huruf`;
    progressBar.style.width = "100%";
    previousButton.disabled = true;
    nextButton.disabled = true;
    wordWrap.hidden = true;
    masteryLabel.textContent = `Dikuasai ${getLevelMastery()} dari ${lessons.hijaiyah.length}`;
    reviewButton.hidden = true;
    saveProgress();
    return;
  }

  if (currentLevel === "angka" && angkaView === "all") {
    renderAllAngka();
    progressLabel.textContent = "1 sampai 100";
    progressBar.style.width = "100%";
    previousButton.disabled = true;
    nextButton.disabled = true;
    wordWrap.hidden = true;
    masteryLabel.textContent = `Dikuasai ${getLevelMastery()} dari ${lessons.angka.length}`;
    reviewButton.hidden = true;
    saveProgress();
    return;
  }

  wordWrap.hidden = false;
  nextButton.disabled = false;

  const completed = completedQuestions.has(getQuestionKey());
  wordText.textContent = lesson.text;
  wordText.hidden = practiceMode === "listen";
  wordText.lang = currentLanguage === "arab" ? "ar" : currentLanguage === "english" ? "en" : "id";
  wordText.dir = currentLanguage === "arab" ? "rtl" : "auto";
  letterName.hidden = currentLevel !== "hijaiyah"
    || (practiceMode === "listen" && !completed);
  letterName.textContent = currentLevel === "hijaiyah" ? lesson.name : "";
  listenInstruction.hidden = practiceMode !== "listen";
  document.querySelector("#wordButton").classList.toggle("listening", practiceMode === "listen");
  document.querySelector("#wordButton").classList.toggle("hijaiyah-letter", currentLevel === "hijaiyah");
  document.querySelector("#wordButton").setAttribute(
    "aria-label",
    practiceMode === "listen"
      ? "Putar ulang suara soal"
      : currentLevel === "hijaiyah" ? "Dengarkan nama huruf hijaiyah" : "Dengarkan kata"
  );
  levelLabel.textContent = levelNames[currentLevel];
  const illustration = currentLevel === "kata" || currentLevel === "englishWords" || currentLevel === "arabicWords"
    ? lesson
    : null;
  wordIllustration.hidden = !illustration?.emoji || (practiceMode === "listen" && !completed);
  if (illustration?.emoji) {
    illustrationEmoji.textContent = illustration.emoji;
    illustrationCaption.textContent = illustration.meaning || illustration.text;
    wordIllustration.setAttribute("role", "img");
    wordIllustration.setAttribute("aria-label", `Ilustrasi ${illustration.text}`);
  } else {
    wordIllustration.removeAttribute("role");
    wordIllustration.removeAttribute("aria-label");
  }
  progressLabel.textContent = reviewQueue
    ? `Ulangi ${reviewPosition + 1} dari ${reviewQueue.length}`
    : `${lessonIndex + 1} dari ${lessonsForLevel.length}`;
  progressBar.style.width = `${((lessonIndex + 1) / lessonsForLevel.length) * 100}%`;
  previousButton.disabled = reviewQueue ? reviewQueue.length < 2 : lessonIndex === 0;
  nextButton.disabled = reviewQueue ? reviewQueue.length < 2 : false;
  answerChoices.innerHTML = "";
  answerChoices.className = "answer-grid";
  const questionKey = getQuestionKey();
  const questionCompleted = completedQuestions.has(questionKey);
  shuffle(lesson.choices).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = choice;
    button.lang = currentLanguage === "arab" ? "ar" : currentLanguage === "english" ? "en" : "id";
    button.dir = currentLanguage === "arab" ? "rtl" : "auto";
    button.disabled = questionCompleted;
    if (questionCompleted && choice === lesson.text) button.classList.add("correct");
    button.addEventListener("click", () => checkAnswer(button, choice));
    answerChoices.appendChild(button);
  });
  saveProgress();
}

function getQuestionKey() {
  return `${practiceMode}:${currentLevel}:${getCurrentIndex()}`;
}

function getCurrentIndex() {
  return reviewQueue ? reviewQueue[reviewPosition] : currentIndex;
}

function getLevelMastery() {
  return lessons[currentLevel].filter((_, index) =>
    completedQuestions.has(`${practiceMode}:${currentLevel}:${index}`)
  ).length;
}

function getLevelMisses() {
  return lessons[currentLevel]
    .map((_, index) => `${practiceMode}:${currentLevel}:${index}`)
    .filter((questionKey) => missedQuestions.has(questionKey));
}

function setGridOrder(order) {
  gridOrder = order;
  orderedHijaiyah = order === "random" ? shuffle(hijaiyahLessons) : hijaiyahLessons;
  orderedAbjad = order === "random" ? shuffle(lessons.abjad) : lessons.abjad;
  orderedAngka = order === "random" ? shuffle(angkaLessons) : angkaLessons;
  orderedEnglishAlphabet = order === "random" ? shuffle(englishAlphabet) : englishAlphabet;
}

function renderAllHijaiyah() {
  answerChoices.innerHTML = "";
  answerChoices.className = "all-hijaiyah-grid";

  orderedHijaiyah.forEach((lesson) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hijaiyah-button";
    button.setAttribute("aria-label", `Huruf ${lesson.name}`);
    if (completedQuestions.has(`${practiceMode}:hijaiyah:${hijaiyahLessons.indexOf(lesson)}`)) {
      button.classList.add("mastered");
    }

    const glyph = document.createElement("span");
    glyph.className = "hijaiyah-glyph";
    glyph.lang = "ar";
    glyph.dir = "rtl";
    glyph.textContent = lesson.text;
    const name = document.createElement("span");
    name.className = "hijaiyah-name";
    name.textContent = lesson.name;
    button.append(glyph, name);
    button.addEventListener("click", () => speak(lesson.speak, lesson.audio));
    answerChoices.appendChild(button);
  });
}

function renderAllAbjad() {
  const lessonList = currentLevel === "englishAlphabet" ? orderedEnglishAlphabet : orderedAbjad;
  const levelLessons = lessons[currentLevel];
  answerChoices.innerHTML = "";
  answerChoices.className = "all-abjad-grid";

  lessonList.forEach((lesson) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "abjad-button";
    button.textContent = lesson.text;
    button.setAttribute("aria-label", `Huruf ${lesson.text}`);
    if (completedQuestions.has(`${practiceMode}:${currentLevel}:${levelLessons.indexOf(lesson)}`)) {
      button.classList.add("mastered");
    }
    button.addEventListener("click", () => speak(lesson.speak));
    answerChoices.appendChild(button);
  });
}

function renderAllAngka() {
  answerChoices.innerHTML = "";
  answerChoices.className = "all-angka-grid";

  orderedAngka.forEach((lesson) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "angka-button";
    button.textContent = lesson.text;
    button.setAttribute("aria-label", `Angka ${lesson.text}, ${lesson.speak}`);
    if (completedQuestions.has(`${practiceMode}:angka:${Number(lesson.text) - 1}`)) {
      button.classList.add("mastered");
    }
    button.addEventListener("click", () => speak(lesson.speak));
    answerChoices.appendChild(button);
  });
}

function checkAnswer(button, choice) {
  const questionKey = getQuestionKey();
  if (completedQuestions.has(questionKey) || button.disabled) return;

  const lesson = lessons[currentLevel][getCurrentIndex()];
  if (choice === lesson.text) {
    completedQuestions.add(questionKey);
    missedQuestions.delete(questionKey);
    button.classList.add("correct");
    score += 1;
    scoreElement.textContent = score;
    if (reviewQueue) {
      reviewQueue = reviewQueue.filter((index) => missedQuestions.has(`${practiceMode}:${currentLevel}:${index}`));
      reviewPosition = Math.min(reviewPosition, Math.max(0, reviewQueue.length - 1));
      if (reviewQueue.length === 0) {
        reviewQueue = null;
        reviewPosition = 0;
        progressStatusMessage = "Bagus! Semua soal sulit di level ini sudah diulang.";
      }
    }
    render();
    saveProgress();
    speak(lesson.speak, lesson.audio);
    celebrate();
  } else {
    missedQuestions.add(questionKey);
    button.classList.add("wrong");
    button.disabled = true;
    masteryLabel.textContent = `Dikuasai ${getLevelMastery()} dari ${lessons[currentLevel].length}`;
    reviewButton.hidden = false;
    reviewButton.textContent = reviewQueue
      ? `Keluar dari pengulangan (${reviewPosition + 1}/${reviewQueue.length})`
      : `Ulangi soal sulit (${getLevelMisses().length})`;
    saveProgress();
    speak("Coba lagi");
  }
}

function celebrate() {
  const colors = ["#ff9e46", "#ffd76a", "#5d7ef6", "#56c891", "#f58da4"];
  for (let i = 0; i < 18; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${10 + Math.random() * 80}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    celebration.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

document.querySelectorAll(".language-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentLanguage = tab.dataset.language;
    currentLevel = languageLevels[currentLanguage][0];
    currentIndex = 0;
    reviewQueue = null;
    reviewPosition = 0;
    render();
  });
});

document.querySelectorAll(".practice-mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    practiceMode = button.dataset.practiceMode;
    reviewQueue = null;
    reviewPosition = 0;
    render();
    if (practiceMode === "listen") {
      const lesson = lessons[currentLevel][getCurrentIndex()];
      speak(lesson.speak, lesson.audio);
    }
  });
});

document.querySelectorAll(".hijaiyah-view-button").forEach((button) => {
  button.addEventListener("click", () => {
    hijaiyahView = button.dataset.hijaiyahView;
    render();
  });
});

document.querySelectorAll(".abjad-view-button").forEach((button) => {
  button.addEventListener("click", () => {
    abjadView = button.dataset.abjadView;
    render();
  });
});

reviewButton.addEventListener("click", () => {
  if (reviewQueue) {
    reviewQueue = null;
    reviewPosition = 0;
  } else {
    reviewQueue = getLevelMisses().map((questionKey) => Number(questionKey.split(":")[2]));
    reviewPosition = 0;
    if (reviewQueue.length > 0 && practiceMode === "listen") {
      const lesson = lessons[currentLevel][getCurrentIndex()];
      speak(lesson.speak, lesson.audio);
    }
  }
  render();
});

document.querySelectorAll(".angka-view-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".angka-view-button.active").classList.remove("active");
    button.classList.add("active");
    angkaView = button.dataset.angkaView;
    answerChoices.className = angkaView === "all" ? "all-angka-grid" : "answer-grid";
    render();
  });
});

document.querySelectorAll(".grid-order-button").forEach((button) => {
  button.addEventListener("click", () => {
    setGridOrder(button.dataset.gridOrder);
    document.querySelectorAll(".grid-order-button").forEach((orderButton) => {
      const active = orderButton.dataset.gridOrder === gridOrder;
      orderButton.classList.toggle("active", active);
      orderButton.setAttribute("aria-pressed", String(active));
    });
    render();
  });
});

document.querySelector("#wordButton").addEventListener("click", () => {
  const lesson = lessons[currentLevel][getCurrentIndex()];
  speak(lesson.speak, lesson.audio);
});

voiceSelect.addEventListener("change", () => {
  selectedVoice = voiceSelect.value === "auto"
    ? null
    : speechVoices[Number(voiceSelect.value)] || null;
  updateVoiceStatus();
});

previousButton.addEventListener("click", () => {
  if (reviewQueue && reviewQueue.length > 1) {
    reviewPosition = (reviewPosition - 1 + reviewQueue.length) % reviewQueue.length;
    render();
  } else if (currentIndex > 0) {
    currentIndex -= 1;
    render();
  }
});

nextButton.addEventListener("click", () => {
  if (reviewQueue && reviewQueue.length > 1) {
    reviewPosition = (reviewPosition + 1) % reviewQueue.length;
  } else {
    const list = lessons[currentLevel];
    currentIndex = (currentIndex + 1) % list.length;
  }
  render();
  if (reviewQueue && practiceMode === "listen") {
    const lesson = lessons[currentLevel][getCurrentIndex()];
    speak(lesson.speak, lesson.audio);
  }
});

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  if (!soundEnabled) {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    currentAudio?.pause();
    currentAudio = null;
  }
  soundToggle.classList.toggle("muted", !soundEnabled);
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.setAttribute("aria-label", soundEnabled ? "Suara aktif" : "Suara mati");
  if (soundEnabled) speak("Suara aktif");
});

resetProgressButton.addEventListener("click", () => {
  if (!window.confirm("Hapus semua progres, bintang, dan soal yang perlu diulang di perangkat ini?")) return;

  try {
    localStorage.removeItem(progressStorageKey);
  } catch {
    progressStatusMessage = "Progres tidak dapat dihapus di browser ini.";
    progressStatus.textContent = progressStatusMessage;
    return;
  }

  score = 0;
  currentLanguage = "arab";
  currentLevel = "hijaiyah";
  currentIndex = 0;
  practiceMode = "read";
  hijaiyahView = "single";
  abjadView = "single";
  angkaView = "single";
  setGridOrder("ordered");
  completedQuestions.clear();
  missedQuestions.clear();
  reviewQueue = null;
  reviewPosition = 0;
  progressStatusMessage = "Progres dan bintang sudah direset.";
  scoreElement.textContent = "0";
  document.querySelectorAll(".abjad-view-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.abjadView === abjadView);
  });
  document.querySelectorAll(".hijaiyah-view-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.hijaiyahView === hijaiyahView);
  });
  document.querySelectorAll(".angka-view-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.angkaView === angkaView);
  });
  render();
});

loadSpeechVoices();
if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", loadSpeechVoices);
}
loadProgress();
scoreElement.textContent = score;
render();
