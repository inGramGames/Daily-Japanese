const WORDS = [
  {
    id: "komorebi",
    kana: "こもれび",
    kanji: "木漏れ日",
    romaji: "komorebi",
    meaning: "sunlight filtering through trees",
    exampleJa: "木漏れ日が道をきらきら照らしている。",
    exampleEn: "Sunlight filtering through the trees sparkles on the path.",
    quiz: "What kind of light does 木漏れ日 describe?"
  },
  {
    id: "yume",
    kana: "ゆめ",
    kanji: "夢",
    romaji: "yume",
    meaning: "dream",
    exampleJa: "大きな夢を持っています。",
    exampleEn: "I have a big dream.",
    quiz: "Which word means dream?"
  },
  {
    id: "sora",
    kana: "そら",
    kanji: "空",
    romaji: "sora",
    meaning: "sky",
    exampleJa: "今日の空はとても青いです。",
    exampleEn: "Today's sky is very blue.",
    quiz: "What does 空 mean?"
  },
  {
    id: "hoshi",
    kana: "ほし",
    kanji: "星",
    romaji: "hoshi",
    meaning: "star",
    exampleJa: "夜に星を見ました。",
    exampleEn: "I saw stars at night.",
    quiz: "How do you say star in Japanese?"
  },
  {
    id: "kokoro",
    kana: "こころ",
    kanji: "心",
    romaji: "kokoro",
    meaning: "heart; mind",
    exampleJa: "心が落ち着きました。",
    exampleEn: "My heart felt calm.",
    quiz: "心 can mean heart or what else?"
  },
  {
    id: "hikari",
    kana: "ひかり",
    kanji: "光",
    romaji: "hikari",
    meaning: "light",
    exampleJa: "窓から光が入ります。",
    exampleEn: "Light comes in through the window.",
    quiz: "What does 光 mean?"
  },
  {
    id: "kaze",
    kana: "かぜ",
    kanji: "風",
    romaji: "kaze",
    meaning: "wind",
    exampleJa: "やさしい風が吹いています。",
    exampleEn: "A gentle wind is blowing.",
    quiz: "How do you say wind?"
  },
  {
    id: "mizu",
    kana: "みず",
    kanji: "水",
    romaji: "mizu",
    meaning: "water",
    exampleJa: "水を一杯ください。",
    exampleEn: "Please give me a glass of water.",
    quiz: "What does 水 mean?"
  },
  {
    id: "hana",
    kana: "はな",
    kanji: "花",
    romaji: "hana",
    meaning: "flower",
    exampleJa: "庭に花が咲いています。",
    exampleEn: "Flowers are blooming in the garden.",
    quiz: "Which word means flower?"
  },
  {
    id: "tsuki",
    kana: "つき",
    kanji: "月",
    romaji: "tsuki",
    meaning: "moon; month",
    exampleJa: "月がきれいですね。",
    exampleEn: "The moon is beautiful, isn't it?",
    quiz: "月 can mean moon or what time unit?"
  },
  {
    id: "neko",
    kana: "ねこ",
    kanji: "猫",
    romaji: "neko",
    meaning: "cat",
    exampleJa: "猫がいすの上で寝ています。",
    exampleEn: "The cat is sleeping on the chair.",
    quiz: "How do you say cat?"
  },
  {
    id: "inu",
    kana: "いぬ",
    kanji: "犬",
    romaji: "inu",
    meaning: "dog",
    exampleJa: "犬と公園を散歩します。",
    exampleEn: "I walk with the dog in the park.",
    quiz: "What does 犬 mean?"
  },
  {
    id: "tomodachi",
    kana: "ともだち",
    kanji: "友達",
    romaji: "tomodachi",
    meaning: "friend",
    exampleJa: "友達と映画を見ます。",
    exampleEn: "I will watch a movie with a friend.",
    quiz: "Which word means friend?"
  },
  {
    id: "taberu",
    kana: "たべる",
    kanji: "食べる",
    romaji: "taberu",
    meaning: "to eat",
    exampleJa: "朝ごはんを食べます。",
    exampleEn: "I eat breakfast.",
    quiz: "What action does 食べる describe?"
  },
  {
    id: "nomu",
    kana: "のむ",
    kanji: "飲む",
    romaji: "nomu",
    meaning: "to drink",
    exampleJa: "温かいお茶を飲みます。",
    exampleEn: "I drink warm tea.",
    quiz: "How do you say to drink?"
  },
  {
    id: "miru",
    kana: "みる",
    kanji: "見る",
    romaji: "miru",
    meaning: "to see; to watch",
    exampleJa: "夜にアニメを見ます。",
    exampleEn: "I watch anime at night.",
    quiz: "What does 見る mean?"
  },
  {
    id: "kiku",
    kana: "きく",
    kanji: "聞く",
    romaji: "kiku",
    meaning: "to listen; to ask",
    exampleJa: "音楽を聞いています。",
    exampleEn: "I am listening to music.",
    quiz: "聞く can mean listen or what else?"
  },
  {
    id: "benkyou",
    kana: "べんきょう",
    kanji: "勉強",
    romaji: "benkyo",
    meaning: "study",
    exampleJa: "毎日日本語を勉強します。",
    exampleEn: "I study Japanese every day.",
    quiz: "Which word means study?"
  },
  {
    id: "ganbaru",
    kana: "がんばる",
    kanji: "頑張る",
    romaji: "ganbaru",
    meaning: "to do one's best",
    exampleJa: "テストのために頑張ります。",
    exampleEn: "I will do my best for the test.",
    quiz: "What encouraging verb means to do one's best?"
  },
  {
    id: "ureshii",
    kana: "うれしい",
    kanji: "嬉しい",
    romaji: "ureshii",
    meaning: "happy; glad",
    exampleJa: "会えてとても嬉しいです。",
    exampleEn: "I am very happy to meet you.",
    quiz: "What feeling does 嬉しい express?"
  },
  {
    id: "yasashii",
    kana: "やさしい",
    kanji: "優しい",
    romaji: "yasashii",
    meaning: "kind; gentle",
    exampleJa: "先生はとても優しいです。",
    exampleEn: "The teacher is very kind.",
    quiz: "Which adjective means kind or gentle?"
  },
  {
    id: "hayai",
    kana: "はやい",
    kanji: "早い",
    romaji: "hayai",
    meaning: "early",
    exampleJa: "今日は早く起きました。",
    exampleEn: "I woke up early today.",
    quiz: "What does 早い mean?"
  },
  {
    id: "atarashii",
    kana: "あたらしい",
    kanji: "新しい",
    romaji: "atarashii",
    meaning: "new",
    exampleJa: "新しい本を買いました。",
    exampleEn: "I bought a new book.",
    quiz: "How do you say new?"
  },
  {
    id: "furusato",
    kana: "ふるさと",
    kanji: "故郷",
    romaji: "furusato",
    meaning: "hometown",
    exampleJa: "夏に故郷へ帰ります。",
    exampleEn: "I will return to my hometown in summer.",
    quiz: "What does 故郷 mean?"
  },
  {
    id: "omoi",
    kana: "おもい",
    kanji: "思い",
    romaji: "omoi",
    meaning: "thought; feeling",
    exampleJa: "その思いを手紙に書きました。",
    exampleEn: "I wrote that feeling in a letter.",
    quiz: "思い refers to a thought or what else?"
  },
  {
    id: "tabi",
    kana: "たび",
    kanji: "旅",
    romaji: "tabi",
    meaning: "journey; trip",
    exampleJa: "京都へ旅をしました。",
    exampleEn: "I took a trip to Kyoto.",
    quiz: "Which word means journey?"
  },
  {
    id: "asa",
    kana: "あさ",
    kanji: "朝",
    romaji: "asa",
    meaning: "morning",
    exampleJa: "朝にコーヒーを飲みます。",
    exampleEn: "I drink coffee in the morning.",
    quiz: "What does 朝 mean?"
  },
  {
    id: "yoru",
    kana: "よる",
    kanji: "夜",
    romaji: "yoru",
    meaning: "night",
    exampleJa: "夜は静かです。",
    exampleEn: "Night is quiet.",
    quiz: "How do you say night?"
  },
  {
    id: "ame",
    kana: "あめ",
    kanji: "雨",
    romaji: "ame",
    meaning: "rain",
    exampleJa: "雨が降っています。",
    exampleEn: "It is raining.",
    quiz: "What does 雨 mean?"
  },
  {
    id: "yuki",
    kana: "ゆき",
    kanji: "雪",
    romaji: "yuki",
    meaning: "snow",
    exampleJa: "雪が静かに降ります。",
    exampleEn: "Snow falls quietly.",
    quiz: "Which word means snow?"
  }
];

const STORAGE_KEYS = {
  learned: "jp-widget.learned",
  favorites: "jp-widget.favorites",
  streak: "jp-widget.streak",
  lastLearnedDate: "jp-widget.lastLearnedDate"
};

const $ = (selector) => document.querySelector(selector);

const todayDate = $("#todayDate");
const challengeDay = $("#challengeDay");
const wordKana = $("#wordKana");
const wordKanji = $("#wordKanji");
const wordRomaji = $("#wordRomaji");
const wordMeaning = $("#wordMeaning");
const exampleJapanese = $("#exampleJapanese");
const exampleEnglish = $("#exampleEnglish");
const quizPrompt = $("#quizPrompt");
const quizAnswer = $("#quizAnswer");
const revealButton = $("#revealButton");
const learnedButton = $("#learnedButton");
const favoriteButton = $("#favoriteButton");
const streakCount = $("#streakCount");
const learnedCount = $("#learnedCount");
const nextWordTime = $("#nextWordTime");
const speakButton = $("#speakButton");

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric"
});

const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getDayIndex = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start + (start.getTimezoneOffset() - now.getTimezoneOffset()) * 60000;
  return Math.floor(diff / 86400000);
};

const loadSet = (key) => {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set();
  }
};

const saveSet = (key, set) => {
  localStorage.setItem(key, JSON.stringify([...set]));
};

const loadStreak = () => {
  const stored = Number(localStorage.getItem(STORAGE_KEYS.streak));
  return Number.isFinite(stored) ? stored : 0;
};

const saveStreak = (value) => {
  localStorage.setItem(STORAGE_KEYS.streak, String(value));
};

const updateCountdown = () => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setHours(24, 0, 0, 0);
  const remaining = Math.max(0, tomorrow - now);
  const hours = String(Math.floor(remaining / 3600000)).padStart(2, "0");
  const minutes = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
  nextWordTime.textContent = `${hours}:${minutes}`;
};

const wordsOffset = 17;
const activeWordIndex = (getDayIndex() + wordsOffset) % WORDS.length;
const activeWord = WORDS[activeWordIndex];
const learned = loadSet(STORAGE_KEYS.learned);
const favorites = loadSet(STORAGE_KEYS.favorites);
let streak = loadStreak();

const renderWord = () => {
  challengeDay.textContent = `Day ${activeWordIndex + 1}/${WORDS.length}`;
  todayDate.textContent = dateFormatter.format(new Date());
  wordKana.textContent = activeWord.kana;
  wordKanji.textContent = activeWord.kanji;
  wordRomaji.textContent = activeWord.romaji;
  wordMeaning.textContent = activeWord.meaning;
  exampleJapanese.textContent = activeWord.exampleJa;
  exampleEnglish.textContent = activeWord.exampleEn;
  quizPrompt.textContent = activeWord.quiz;
  quizAnswer.textContent = activeWord.meaning;
};

const renderProgress = () => {
  const isLearned = learned.has(activeWord.id);
  const isFavorite = favorites.has(activeWord.id);
  const completedToday = localStorage.getItem(STORAGE_KEYS.lastLearnedDate) === getLocalDateKey();

  learnedButton.disabled = completedToday;
  learnedButton.innerHTML = completedToday
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg> Done today'
    : isLearned
      ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg> Review word'
      : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg> Mark learned';

  favoriteButton.setAttribute("aria-pressed", String(isFavorite));
  favoriteButton.innerHTML = isFavorite
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4-4.7-4.6 6.5-.9L12 3Z"></path></svg> Saved'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.8l1.1-6.4-4.7-4.6 6.5-.9L12 3Z"></path></svg> Save';

  streakCount.textContent = streak;
  learnedCount.textContent = `${learned.size}/${WORDS.length}`;
};

const markLearned = () => {
  const today = getLocalDateKey();

  if (localStorage.getItem(STORAGE_KEYS.lastLearnedDate) === today) {
    return;
  }

  const lastLearned = localStorage.getItem(STORAGE_KEYS.lastLearnedDate);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (lastLearned === getLocalDateKey(yesterday)) {
    streak += 1;
  } else if (lastLearned !== today) {
    streak = 1;
  }

  learned.add(activeWord.id);
  saveSet(STORAGE_KEYS.learned, learned);
  saveStreak(streak);
  localStorage.setItem(STORAGE_KEYS.lastLearnedDate, today);
  renderProgress();
};

const toggleFavorite = () => {
  if (favorites.has(activeWord.id)) {
    favorites.delete(activeWord.id);
  } else {
    favorites.add(activeWord.id);
  }

  saveSet(STORAGE_KEYS.favorites, favorites);
  renderProgress();
};

const revealAnswer = () => {
  const isHidden = quizAnswer.hidden;
  quizAnswer.hidden = !isHidden;
  revealButton.innerHTML = isHidden
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3l18 18"></path><path d="M10.6 10.6A3 3 0 0 0 12 15a3 3 0 0 0 2.4-4.8"></path><path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c6.5 0 10 8 10 8a18.7 18.7 0 0 1-3.1 4.3"></path><path d="M6.6 6.6C3.5 8.8 2 12 2 12s3.5 7 10 7a10.4 10.4 0 0 0 5.4-1.6"></path></svg> Hide'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg> Reveal';
};

const speakWord = () => {
  if (!("speechSynthesis" in window)) {
    return;
  }

  const utterance = new SpeechSynthesisUtterance(activeWord.kana);
  utterance.lang = "ja-JP";
  utterance.rate = 0.82;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
};

learnedButton.addEventListener("click", markLearned);
favoriteButton.addEventListener("click", toggleFavorite);
revealButton.addEventListener("click", revealAnswer);
speakButton.addEventListener("click", speakWord);

renderWord();
renderProgress();
updateCountdown();
setInterval(updateCountdown, 60000);
