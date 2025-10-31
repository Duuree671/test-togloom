const words = [
  {
    word: "achieve",
    definition: "To successfully reach a goal or result by effort.",
    translations: {
      mn: "хүрэх, биелүүлэх",
      es: "lograr",
      fr: "atteindre",
      ja: "達成する",
      ko: "달성하다",
      zh: "实现"
    },
    sentence: "She worked hard to achieve her dreams.",
    correctTranslation: "Тэр мөрөөдлөө биелүүлэхийн тулд их хичээсэн.",
    rule: "Verb — used with 'goal', 'dream', 'success'. Structure: achieve + noun."
  },
  {
    word: "create",
    definition: "To make something new or original.",
    translations: {
      mn: "бүтээх",
      es: "crear",
      fr: "créer",
      ja: "作る",
      ko: "창조하다",
      zh: "创造"
    },
    sentence: "Artists create beauty through imagination.",
    correctTranslation: "Уран бүтээлчид төсөөллөөрөө гоо сайхан бүтээдэг.",
    rule: "Verb — 'create + object' (create art, create ideas)."
  },
  {
    word: "eat",
    definition: "To put food into your mouth, chew it, and swallow it.",
    translations: {
      mn: "идэх",
      es: "comer",
      fr: "manger",
      ja: "食べる",
      ko: "먹다",
      zh: "吃"
    },
    sentence: "I usually eat breakfast at 8 a.m.",
    correctTranslation: "Би ихэвчлэн өглөөний цайгаа 8 цагт иддэг.",
    rule: "Verb — eat + food (eat rice, eat dinner). Can be used in continuous: eating."
  },
  {
    word: "drink",
    definition: "To take liquid into your mouth and swallow it.",
    translations: {
      mn: "уух",
      es: "beber",
      fr: "boire",
      ja: "飲む",
      ko: "마시다",
      zh: "喝"
    },
    sentence: "You should drink more water every day.",
    correctTranslation: "Чи өдөр бүр илүү ус уух хэрэгтэй.",
    rule: "Verb — drink + liquid. Common phrases: drink water, drink tea."
  },
  {
    word: "sleep",
    definition: "To rest with your eyes closed and your body not active.",
    translations: {
      mn: "унтах",
      es: "dormir",
      fr: "dormir",
      ja: "寝る",
      ko: "자다",
      zh: "睡觉"
    },
    sentence: "He goes to sleep at 11 p.m.",
    correctTranslation: "Тэр 11 цагт унтдаг.",
    rule: "Verb — go to sleep = fall asleep. Noun form: sleep."
  },
  {
    word: "work",
    definition: "To do a job or tasks for money or purpose.",
    translations: {
      mn: "ажиллах",
      es: "trabajar",
      fr: "travailler",
      ja: "働く",
      ko: "일하다",
      zh: "工作"
    },
    sentence: "My father works in a hospital.",
    correctTranslation: "Миний аав эмнэлэгт ажилладаг.",
    rule: "Verb — work at/in + place. Noun form: work (no plural)."
  },
  {
    word: "go",
    definition: "To move or travel from one place to another.",
    translations: {
      mn: "явах",
      es: "ir",
      fr: "aller",
      ja: "行く",
      ko: "가다",
      zh: "去"
    },
    sentence: "We go to school every morning.",
    correctTranslation: "Бид өглөө бүр сургууль руу явдаг.",
    rule: "Verb — go to + place. Past: went. Future: will go."
  },
  {
    word: "come",
    definition: "To move or travel towards the speaker or place.",
    translations: {
      mn: "ирэх",
      es: "venir",
      fr: "venir",
      ja: "来る",
      ko: "오다",
      zh: "来"
    },
    sentence: "Can you come to my house later?",
    correctTranslation: "Чи дараа манай гэрт ирж чадах уу?",
    rule: "Verb — come + to + place. Opposite of go."
  },
  {
    word: "see",
    definition: "To notice or look at something with your eyes.",
    translations: {
      mn: "харах",
      es: "ver",
      fr: "voir",
      ja: "見る",
      ko: "보다",
      zh: "看见"
    },
    sentence: "I can see the mountains from my window.",
    correctTranslation: "Би цонхноосоо уулсыг харж чадна.",
    rule: "Verb — see + object. Common phrase: see a movie."
  },
  {
    word: "buy",
    definition: "To get something by paying money for it.",
    translations: {
      mn: "худалдан авах",
      es: "comprar",
      fr: "acheter",
      ja: "買う",
      ko: "사다",
      zh: "买"
    },
    sentence: "She wants to buy a new phone.",
    correctTranslation: "Тэр шинэ утас худалдаж авахыг хүсэж байна.",
    rule: "Verb — buy + object. Past: bought."
  },
  {
    word: "write",
    definition: "To form letters or words on paper or screen.",
    translations: {
      mn: "бичих",
      es: "escribir",
      fr: "écrire",
      ja: "書く",
      ko: "쓰다",
      zh: "写"
    },
    sentence: "Please write your name here.",
    correctTranslation: "Энд нэрээ бичнэ үү.",
    rule: "Verb — write + object. Noun: writer, writing."
  }
];

let index = 0;
const wordEl = document.getElementById("word");
const defEl = document.getElementById("definition");
const listEl = document.getElementById("translationList");
const ruleEl = document.getElementById("rule");
const sentenceEl = document.getElementById("sentence");
const feedbackEl = document.getElementById("feedback");
const textarea = document.getElementById("translation");

function showCard() {
  const w = words[index];
  wordEl.textContent = w.word;
  defEl.textContent = w.definition;
  ruleEl.textContent = `📘 ${w.rule}`;
  sentenceEl.textContent = w.sentence;
  listEl.innerHTML = "";
  for (let [lang, trans] of Object.entries(w.translations)) {
    const li = document.createElement("li");
    li.textContent = `${lang.toUpperCase()}: ${trans}`;
    listEl.appendChild(li);
  }
  textarea.value = "";
  feedbackEl.textContent = "";
}

document.getElementById("nextBtn").addEventListener("click", () => {
  index = (index + 1) % words.length;
  showCard();
});
document.getElementById("prevBtn").addEventListener("click", () => {
  index = (index - 1 + words.length) % words.length;
  showCard();
});

document.getElementById("speakSentence").addEventListener("click", () => {
  const utter = new SpeechSynthesisUtterance(words[index].sentence);
  utter.lang = "en-US";
  speechSynthesis.speak(utter);
});

document.getElementById("checkBtn").addEventListener("click", () => {
  const user = textarea.value.trim();
  const correct = words[index].correctTranslation;
  if (!user) {
    feedbackEl.style.color = "#ffd966";
    feedbackEl.textContent = "📝 Орчуулгаа бичнэ үү.";
    return;
  }

  const score = similarity(user, correct);
  if (score > 0.8) {
    feedbackEl.style.color = "#6aff6a";
    feedbackEl.textContent = "✅ Зөв байна! Маш сайн!";
  } else {
    feedbackEl.style.color = "#ff6666";
    const missing = findMissingWords(user, correct);
    feedbackEl.innerHTML = `❌ Алдаа байна.<br>Орхисон эсвэл буруу үгс: ${missing.join(", ")}`;
  }
});

function similarity(a, b) {
  const clean = s => s.replace(/[^\p{L}\p{N}\s]/gu, "").toLowerCase();
  const A = clean(a).split(/\s+/);
  const B = clean(b).split(/\s+/);
  const common = A.filter(x => B.includes(x));
  return common.length / Math.max(B.length, 1);
}

function findMissingWords(user, correct) {
  const u = user.split(/\s+/);
  const c = correct.split(/\s+/);
  return c.filter(w => !u.includes(w)).slice(0, 5);
}

showCard();





    
