// The grammar section: every A1 grammar topic, explained in full, with practice.
// Lessons keep their short grammar cards; each links here to "go deeper".
//
// Topics follow the TORFL elementary level (ТЭУ, A1) grammar list.

import type { CustomQuestion, GrammarCard } from "./types";
import { SITUATIONS, STRESS_CHECK, STRESS_DAY4 } from "./week-01";
import { GENDER, WHO_WHAT } from "./week-02";
import { PLURAL, POSSESSIVE } from "./week-03";
import { DIGITS_10, DIGITS_100, ROUBLES } from "./week-04";
import { ABOUT_ME, FORMS_ALL, JOBS, LANGUAGES } from "./week-05";

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type GrammarTopic = {
  slug: string;
  level: Level;
  category: string;
  title: string;
  /** A short Russian tag shown big on the topic card. */
  tag: string;
  summary: string;
  /** Lesson days where this is taught. */
  days: number[];
  sections: { heading: string; card: GrammarCard }[];
  practice: CustomQuestion[];
  practiceCount: number;
};

export type LevelInfo = {
  level: Level;
  torfl: string;
  name: string;
  description: string;
  /** For levels not written yet: what the grammar will cover. */
  plan?: string[];
};

export const LEVELS: LevelInfo[] = [
  {
    level: "A1",
    torfl: "ТЭУ",
    name: "Elementary",
    description:
      "The sound system, noun gender and plurals, pronouns and possessives, the present tense of verbs, numbers and the basic sentence patterns: everything you need to introduce yourself, ask simple questions and handle a shop or a café.",
  },
  {
    level: "A2",
    torfl: "ТБУ",
    name: "Basic",
    description: "All six cases in the singular and plural, past and future tense, a first look at verb aspect, and verbs of motion.",
    plan: ["The six cases", "Past tense", "Future tense", "Verb aspect: the basics", "Verbs of motion: идти́ / е́хать", "Adjectives and their endings", "Comparatives"],
  },
  {
    level: "B1",
    torfl: "ТРКИ-1",
    name: "Threshold",
    description: "Aspect in depth, prefixed verbs of motion, complex sentences with кото́рый, conditionals and reported speech.",
    plan: ["Aspect in depth", "Prefixed verbs of motion", "кото́рый clauses", "Conditional: е́сли and бы", "Reported speech", "Imperatives"],
  },
  {
    level: "B2",
    torfl: "ТРКИ-2",
    name: "Vantage",
    description: "Participles and gerunds, the passive voice, word formation and the grammar of written Russian.",
    plan: ["Participles", "Gerunds (дееприча́стия)", "The passive voice", "Word formation", "Formal and written style"],
  },
  {
    level: "C1",
    torfl: "ТРКИ-3",
    name: "Advanced",
    description: "Fine shades of aspect and word order, style and register, and complex syntax in speech and writing.",
    plan: ["Word order and emphasis", "Register and style", "Complex syntax"],
  },
  {
    level: "C2",
    torfl: "ТРКИ-4",
    name: "Mastery",
    description: "Near-native control: idiom, nuance, and every register from slang to official language.",
    plan: ["Idiom and set phrases", "Nuance and connotation", "Every register"],
  },
];

export const CATEGORIES = ["Sounds and spelling", "Nouns", "Pronouns", "Verbs", "Numbers", "Building sentences"];

/* ───────────── Practice written for this section ───────────── */

const SAY = (word: string, answer: string, wrong: string[], note: string): CustomQuestion => ({
  prompt: word,
  ask: "How is it said?",
  options: [answer, ...wrong],
  answer,
  say: word,
  note,
});

const SOUNDS: CustomQuestion[] = [
  SAY("друг", "druk", ["drug"], "At the end of a word, г is said like к."),
  SAY("хлеб", "khlyep", ["khlyeb"], "At the end of a word, б is said like п."),
  SAY("го́род", "GO-rat", ["GO-rod", "GO-rad"], "Final д is said like т, and the unstressed о like “a”."),
  SAY("сего́дня", "si-VOD-nya", ["si-GOD-nya", "se-GOD-nya"], "In -его / -ого, г is said like в."),
  SAY("что", "shto", ["chto"], "In что, ч is said like ш."),
  SAY("всегда́", "fsig-DA", ["vsig-DA", "vseg-DA"], "в before с is said like ф."),
  SAY("сда́ча", "ZDA-cha", ["SDA-cha"], "с before д is said like з."),
  SAY("два́дцать", "DVA-tsat'", ["DVAD-tsat'"], "дц is said as one ц."),
  SAY("муж", "moosh", ["moozh"], "At the end of a word, ж is said like ш."),
  SAY("коне́чно", "ka-NYESH-na", ["ka-NYECH-na"], "In коне́чно, ч is said like ш."),
  SAY("здра́вствуйте", "ZDRA-stvuy-tye", ["ZDRAV-stvuy-tye"], "The first в is silent."),
];

const TY_VY: CustomQuestion[] = [
  { prompt: "Your new boss walks in.", ask: "How do you greet her?", options: ["Здра́вствуйте!", "Приве́т!"], answer: "Здра́вствуйте!",
    note: "Someone you don't know well, at work: вы, so здра́вствуйте." },
  { prompt: "Your friend's eight-year-old brother.", ask: "How do you greet him?", options: ["Приве́т!", "Здра́вствуйте!"], answer: "Приве́т!",
    note: "Children always get ты." },
  { prompt: "You want to ask a stranger's name.", ask: "What do you ask?", options: ["Как вас зову́т?", "Как тебя́ зову́т?"], answer: "Как вас зову́т?",
    note: "A stranger: вы, so вас." },
  { prompt: "Two friends at once: “Do you speak English?”", ask: "Pick the Russian.", options: ["Вы говори́те по-англи́йски?", "Ты говори́шь по-англи́йски?"],
    answer: "Вы говори́те по-англи́йски?", note: "More than one person is always вы, even friends." },
  { prompt: "An older neighbour says Хорошо́, спаси́бо. You ask back.", ask: "What do you say?", options: ["А у вас?", "А у тебя́?"], answer: "А у вас?",
    note: "Older people get вы unless they offer ты." },
  { prompt: "To a friend: “Do you understand?”", ask: "Pick the Russian.", options: ["Ты понима́ешь?", "Вы понима́ете?"], answer: "Ты понима́ешь?",
    note: "One friend: ты, and the verb ends in -ешь." },
  { prompt: "Saying goodbye to a friend.", ask: "What do you say?", options: ["Пока́!", "До свида́ния!"], answer: "Пока́!",
    note: "Пока́ is the informal goodbye." },
];

const NO_BE: CustomQuestion[] = [
  { prompt: "“I am a student.”", ask: "Pick the Russian.", options: ["Я студе́нт.", "Я есть студе́нт.", "Я а студе́нт."], answer: "Я студе́нт.",
    note: "No “am” and no “a”: just Я студе́нт." },
  { prompt: "“This is a book.”", ask: "Pick the Russian.", options: ["Э́то кни́га.", "Э́то есть кни́га.", "Э́та кни́га."], answer: "Э́то кни́га.",
    note: "Э́то кни́га = this is a book. Э́та кни́га means “this book”, which isn't a sentence." },
  { prompt: "“My brother is an engineer.”", ask: "Pick the Russian.", options: ["Мой брат инжене́р.", "Мой брат есть инжене́р.", "Моя́ брат инжене́р."],
    answer: "Мой брат инжене́р.", note: "Nothing goes between брат and инжене́р. In writing you will often see a dash instead." },
  { prompt: "“Where is the key?”", ask: "Pick the Russian.", options: ["Где ключ?", "Где есть ключ?", "Где а ключ?"], answer: "Где ключ?",
    note: "Where + the thing. That's all." },
  { prompt: "“Is this a cat?”", ask: "Pick the Russian.", options: ["Э́то кот?", "Есть э́то кот?", "Э́то есть кот?"], answer: "Э́то кот?",
    note: "Same words as the statement, with a rising voice." },
  { prompt: "“Moscow is a city.”", ask: "Pick the Russian.", options: ["Москва́ — го́род.", "Москва́ есть а го́род.", "Москва́ го́рода."],
    answer: "Москва́ — го́род.", note: "Between two nouns, writers put a dash where English has “is”." },
];

const VOT: CustomQuestion[] = [
  { prompt: "Где стол? — Вот ___!", ask: "Which pronoun?", options: ["он", "она́", "оно́", "они́"], answer: "он", say: "Где стол? Вот он!",
    note: "стол is он, so “here it is” is вот он." },
  { prompt: "Где ко́мната? — Вот ___!", ask: "Which pronoun?", options: ["она́", "он", "оно́", "они́"], answer: "она́", say: "Где ко́мната? Вот она́!",
    note: "ко́мната ends in -а: она́." },
  { prompt: "Где окно́? — Вот ___!", ask: "Which pronoun?", options: ["оно́", "он", "она́", "они́"], answer: "оно́", say: "Где окно́? Вот оно́!",
    note: "окно́ ends in -о: оно́." },
  { prompt: "Где де́ти? — Вот ___!", ask: "Which pronoun?", options: ["они́", "он", "она́", "мы"], answer: "они́", say: "Где де́ти? Вот они́!",
    note: "More than one: они́." },
  { prompt: "Где па́па? — Вот ___!", ask: "Which pronoun?", options: ["он", "она́", "оно́", "они́"], answer: "он", say: "Где па́па? Вот он!",
    note: "A man is он, even though па́па ends in -а." },
  { prompt: "А́нна и я = ___", ask: "Which pronoun?", options: ["мы", "вы", "они́", "она́"], answer: "мы", note: "Anna and I = we." },
  { prompt: "“You” to two friends", ask: "Which pronoun?", options: ["вы", "ты", "они́", "мы"], answer: "вы", note: "More than one person is always вы." },
  { prompt: "Как ___ зову́т? (his name)", ask: "Which word?", options: ["его́", "её", "меня́", "тебя́"], answer: "его́", say: "Как его́ зову́т?",
    note: "его́ зову́т = his name is. It's said yi-VO." },
];

const HAVE: CustomQuestion[] = [
  { prompt: "“I have a brother.”", ask: "Pick the Russian.", options: ["У меня́ есть брат.", "Я есть брат.", "У я есть брат.", "Меня́ есть брат."],
    answer: "У меня́ есть брат.", note: "Literally “at me there is a brother”." },
  { prompt: "“Do you have a sister?” (to a friend)", ask: "Pick the Russian.", options: ["У тебя́ есть сестра́?", "У вас есть сестра́?", "Ты есть сестра́?"],
    answer: "У тебя́ есть сестра́?", note: "A friend: тебя́." },
  { prompt: "“He has a son.”", ask: "Pick the Russian.", options: ["У него́ есть сын.", "У его́ есть сын.", "У он есть сын."],
    answer: "У него́ есть сын.", note: "After у, его́ gets an н: у него́." },
  { prompt: "“She has a dog.”", ask: "Pick the Russian.", options: ["У неё есть соба́ка.", "У её есть соба́ка.", "У она́ есть соба́ка."],
    answer: "У неё есть соба́ка.", note: "After у, её gets an н: у неё." },
  { prompt: "“We have a cat.”", ask: "Pick the Russian.", options: ["У нас есть кот.", "У мы есть кот.", "У нас есть кота́."],
    answer: "У нас есть кот.", note: "мы → у нас." },
  { prompt: "“Do you have a key?” (formal)", ask: "Pick the Russian.", options: ["У вас есть ключ?", "У тебя́ есть ключ?", "Вы есть ключ?"],
    answer: "У вас есть ключ?", note: "Formal: вас." },
  { prompt: "“They have children.”", ask: "Pick the Russian.", options: ["У них есть де́ти.", "У их есть де́ти.", "У они́ есть де́ти."],
    answer: "У них есть де́ти.", note: "After у, их gets an н: у них." },
];

const PLURAL_MORE: CustomQuestion[] = [
  { prompt: "окно́", ask: "Which is the plural?", options: ["о́кна", "окны́"], answer: "о́кна", say: "о́кна",
    note: "-о becomes -а, and the stress moves: о́кна." },
  { prompt: "сло́во", ask: "Which is the plural?", options: ["слова́", "сло́вы"], answer: "слова́", say: "слова́", note: "-о becomes -а: слова́." },
  { prompt: "мо́ре", ask: "Which is the plural?", options: ["моря́", "мо́ри"], answer: "моря́", say: "моря́", note: "-е becomes -я: моря́." },
  { prompt: "друг", ask: "Which is the plural?", options: ["друзья́", "дру́ги"], answer: "друзья́", say: "друзья́", note: "Irregular: друзья́. Learn it as a word." },
  { prompt: "ребёнок", ask: "Which is the plural?", options: ["де́ти", "ребёнки"], answer: "де́ти", say: "де́ти", note: "Irregular: one child is ребёнок, children are де́ти." },
  { prompt: "музе́й", ask: "Which is the plural?", options: ["музе́и", "музе́ы"], answer: "музе́и", say: "музе́и", note: "-й becomes -и." },
];

const PEOPLE: CustomQuestion[] = [
  { prompt: "“Anna is a student.”", ask: "Pick the Russian.", options: ["А́нна студе́нтка.", "А́нна студе́нт."], answer: "А́нна студе́нтка.",
    note: "A woman who studies: студе́нтка." },
  { prompt: "“I'm Swedish.” (a woman)", ask: "Pick the Russian.", options: ["Я шве́дка.", "Я швед."], answer: "Я шве́дка.", note: "швед is a man, шве́дка a woman." },
  { prompt: "“She is Russian.”", ask: "Pick the Russian.", options: ["Она́ ру́сская.", "Она́ ру́сский."], answer: "Она́ ру́сская.",
    note: "ру́сский is an adjective, so it changes its ending: ру́сская for a woman." },
  { prompt: "“Maria is a lawyer.”", ask: "Pick the Russian.", options: ["Мари́я юри́ст.", "Мари́я юри́стка."], answer: "Мари́я юри́ст.",
    note: "Many jobs have one word for everyone: она́ юри́ст, она́ инжене́р, она́ программи́ст." },
  ...JOBS,
];

const QUESTIONS: CustomQuestion[] = [
  { prompt: "“Where are you from?” (formal)", ask: "Pick the Russian.", options: ["Отку́да вы?", "Где вы?", "Как вы?", "Кто вы?"], answer: "Отку́да вы?",
    note: "отку́да = where from. где = where (at)." },
  { prompt: "“How much is it?”", ask: "Pick the Russian.", options: ["Ско́лько сто́ит?", "Как сто́ит?", "Что сто́ит?", "Где сто́ит?"], answer: "Ско́лько сто́ит?",
    note: "ско́лько = how much, how many." },
  { prompt: "“Who is this?”", ask: "Pick the Russian.", options: ["Кто э́то?", "Что э́то?", "Где э́то?", "Как э́то?"], answer: "Кто э́то?",
    note: "People and animals: кто." },
  { prompt: "“What do you do for work?”", ask: "Pick the Russian.", options: ["Кем вы рабо́таете?", "Что вы рабо́таете?", "Кто вы рабо́таете?"],
    answer: "Кем вы рабо́таете?", note: "Literally “as whom do you work?”" },
  { prompt: "“Do you understand?” (formal)", ask: "Pick the Russian.", options: ["Вы понима́ете?", "Что вы понима́ете?", "Как вы понима́ете?"],
    answer: "Вы понима́ете?", note: "A yes/no question: no question word, just a rising voice." },
  { prompt: "“How are you?”", ask: "Pick the Russian.", options: ["Как дела́?", "Где дела́?", "Что дела́?", "Ско́лько дела́?"], answer: "Как дела́?",
    note: "как = how." },
  { prompt: "“Where is the kiosk?”", ask: "Pick the Russian.", options: ["Где кио́ск?", "Отку́да кио́ск?", "Куда́ кио́ск?"], answer: "Где кио́ск?",
    note: "где = where something is." },
];

/* ───────────── Topics ───────────── */

export const TOPICS: GrammarTopic[] = [
  {
    slug: "stress",
    level: "A1",
    category: "Sounds and spelling",
    title: "Stress and vowel sounds",
    tag: "о́",
    summary: "One strong syllable per word, and how it changes the sound of every other vowel.",
    days: [4, 6],
    sections: [
      {
        heading: "One strong syllable",
        card: {
          body: [
            "Every Russian word with more than one syllable has exactly one stressed syllable. It is louder, longer and clearer than the others.",
            "Russians don't mark it in writing. Learning materials do, and Govori shows it in red. Learn every word with its stress: if you put it in the wrong place, people may not recognise the word.",
            "One letter always tells you the stress: ё is always stressed (ёж, её, ребёнок).",
          ],
          examples: [
            { ru: "молоко́", tr: "ma-la-KO", en: "Milk" },
            { ru: "хорошо́", tr: "kha-ra-SHO", en: "Good" },
            { ru: "говори́ть", tr: "ga-va-REET'", en: "To speak" },
          ],
        },
      },
      {
        heading: "What happens to the other vowels",
        card: {
          body: [
            "Vowels away from the stress get weaker. This is the main reason written and spoken Russian look different.",
            "О without stress sounds like “a” (this is called а́канье). Е and я without stress sound close to “i”.",
            "А, у, ы and и stay much the same.",
          ],
          table: {
            head: ["Letter", "Stressed", "Not stressed", "Example"],
            rows: [
              ["о", "“o” as in more", "“a”", "молоко́ · ma-la-KO"],
              ["е", "“ye” as in yes", "close to “i”", "сестра́ · sis-TRA"],
              ["я", "“ya” as in yard", "close to “i”", "пятна́дцать · pit-NA-tsat'"],
              ["ё", "“yo”", "always stressed", "её · yi-YO"],
            ],
          },
          soundTips: true,
        },
      },
      {
        heading: "Stress can move",
        card: {
          body: [
            "In some words the stress moves when the word changes. You don't need rules for this at A1: just notice it each time you meet a new form.",
          ],
          examples: [
            { ru: "стол → столы́", tr: "stol → sta-LY", en: "Table → tables" },
            { ru: "учу́ → у́чишь", tr: "u-CHU → U-chish", en: "I learn → you learn" },
            { ru: "смотрю́ → смо́тришь", tr: "smat-RYU → SMOT-rish", en: "I watch → you watch" },
          ],
          rule: "Find the stress first. It tells you how every other vowel sounds.",
        },
      },
    ],
    practice: [...STRESS_DAY4, ...STRESS_CHECK],
    practiceCount: 10,
  },
  {
    slug: "consonants",
    level: "A1",
    category: "Sounds and spelling",
    title: "When letters change their sound",
    tag: "г→к",
    summary: "Why друг is said “druk” and сего́дня “si-VOD-nya”: the few rules behind spelling surprises.",
    days: [4],
    sections: [
      {
        heading: "At the end of a word",
        card: {
          body: [
            "Six consonants come in pairs: one with voice (your throat buzzes) and one without. At the very end of a word, the voiced one loses its voice.",
            "You still write the same letter. Russian spells the word, not the sound, so the word looks the same in every form: друг, друзья́.",
          ],
          table: {
            head: ["Written", "Said at the end", "Example"],
            rows: [
              ["б", "п", "хлеб · khlyep"],
              ["в", "ф", "Ивано́в · i-va-NOF"],
              ["г", "к", "друг · druk"],
              ["д", "т", "го́род · GO-rat"],
              ["ж", "ш", "муж · moosh"],
              ["з", "с", "раз · ras"],
            ],
          },
        },
      },
      {
        heading: "Next to another consonant",
        card: {
          body: [
            "Two consonants side by side agree with each other: the second one decides. Before a voiceless sound, a voiced one goes voiceless. Before a voiced one, the opposite.",
            "в is the exception in one direction: it never makes the sound before it voiced (свой, твой).",
          ],
          examples: [
            { ru: "всегда́", tr: "fsig-DA", en: "Always" },
            { ru: "шве́дский", tr: "SHVYET-skiy", en: "Swedish" },
            { ru: "сда́ча", tr: "ZDA-cha", en: "Change (money back)" },
            { ru: "мужчи́на", tr: "moo-SHCHEE-na", en: "Man" },
          ],
          soundTips: true,
        },
      },
      {
        heading: "The handful of surprises",
        card: {
          body: [
            "A few common words don't follow the spelling at all. There are not many, and you meet them every day, so they stick fast.",
          ],
          table: {
            head: ["Spelling", "Said", "Words"],
            rows: [
              ["г in -ого, -его", "в", "сего́дня · его́ · ничего́"],
              ["ч in что, коне́чно", "ш", "что · коне́чно · ску́чно"],
              ["дц, тц", "one ц", "два́дцать · пятна́дцать"],
              ["вств", "first в silent", "здра́вствуйте · чу́вствовать"],
            ],
          },
          rule: "Spelling shows the word, not the sound. A few rules cover almost every difference.",
        },
      },
    ],
    practice: SOUNDS,
    practiceCount: 10,
  },
  {
    slug: "ty-vy",
    level: "A1",
    category: "Pronouns",
    title: "Ты and вы: informal and formal",
    tag: "ты/вы",
    summary: "Two words for “you”, and everything that changes with them.",
    days: [5, 7],
    sections: [
      {
        heading: "Who gets which",
        card: {
          body: [
            "Ты is for one person you're close to: friends, family, children, and people your age in relaxed settings.",
            "Вы is for strangers, older people, anyone at work you don't know well, and for any group of two or more, friends included.",
            "Moving from вы to ты is a small step in a relationship. The older or more senior person usually offers it: Дава́й на ты? (Shall we say ты?).",
          ],
          table: {
            head: ["Situation", "Use"],
            rows: [
              ["A friend, a sibling, a child", "ты"],
              ["A shop assistant, a stranger, a teacher", "вы"],
              ["Your friend's parents", "вы"],
              ["Two or more people, anyone", "вы"],
            ],
          },
        },
      },
      {
        heading: "What changes with them",
        card: {
          body: ["The choice runs through the whole conversation: greetings, questions and verb endings."],
          table: {
            head: ["", "Formal (вы)", "Informal (ты)"],
            rows: [
              ["Hello", "здра́вствуйте", "приве́т"],
              ["Goodbye", "до свида́ния", "пока́"],
              ["What's your name?", "как вас зову́т?", "как тебя́ зову́т?"],
              ["And you?", "а у вас?", "а у тебя́?"],
              ["You understand", "вы понима́ете", "ты понима́ешь"],
              ["Excuse me", "извини́те", "извини́"],
            ],
          },
          rule: "Not sure? Use вы. Too polite is never rude.",
        },
      },
    ],
    practice: [...TY_VY, ...SITUATIONS],
    practiceCount: 8,
  },
  {
    slug: "no-be",
    level: "A1",
    category: "Building sentences",
    title: "No “am”, no “a”, no “the”",
    tag: "э́то",
    summary: "Russian sentences leave out three things English can't live without.",
    days: [7, 27],
    sections: [
      {
        heading: "No “to be” in the present",
        card: {
          body: [
            "In the present tense, Russian simply leaves out am, is and are. Я студе́нт is “I am a student”. Он до́ма is “he is at home”.",
            "In writing, a dash often stands where English has “is” between two nouns: Москва́ — го́род.",
            "Есть means “there is” or, after у меня́, “I have”. It never translates “am” or “is” in a sentence like “I am a student”.",
          ],
          examples: [
            { ru: "Я студе́нт.", tr: "ya stu-DYENT", en: "I'm a student." },
            { ru: "Мой брат инжене́р.", tr: "moy brat in-zhi-NYER", en: "My brother is an engineer." },
            { ru: "Москва́ — го́род.", tr: "mask-VA GO-rat", en: "Moscow is a city." },
          ],
        },
      },
      {
        heading: "No articles",
        card: {
          body: [
            "Russian has no “a” and no “the”. Кни́га means “a book” or “the book”: the situation makes it clear.",
            "Э́то means “this is”, “that is” or “these are”. It points; it doesn't change.",
          ],
          examples: [
            { ru: "Э́то кни́га.", tr: "E-ta KNEE-ga", en: "This is a book." },
            { ru: "Где кни́га?", tr: "gdye KNEE-ga", en: "Where is the book?" },
            { ru: "Э́то мои́ друзья́.", tr: "E-ta ma-EE druz'-YA", en: "These are my friends." },
          ],
          rule: "Say the things themselves. Russian adds no glue words.",
        },
      },
    ],
    practice: NO_BE,
    practiceCount: 6,
  },
  {
    slug: "gender",
    level: "A1",
    category: "Nouns",
    title: "Noun gender: он, она́, оно́",
    tag: "он",
    summary: "Every noun is masculine, feminine or neuter, and the last letter almost always tells you which.",
    days: [8, 12],
    sections: [
      {
        heading: "Look at the last letter",
        card: {
          body: [
            "Russian nouns have three genders. For things it isn't about meaning at all, only about the ending. A table is он, a room is она́, a window is оно́.",
          ],
          table: {
            head: ["Ends in", "Gender", "Examples"],
            rows: [
              ["a consonant or -й", "он", "стол · дом · чай · музе́й"],
              ["-а or -я", "она́", "ко́мната · шко́ла · семья́"],
              ["-о or -е", "оно́", "окно́ · письмо́ · мо́ре"],
              ["-ь", "он or она́: learn each one", "день (он) · мать (она́)"],
            ],
          },
        },
      },
      {
        heading: "People go by who they are",
        card: {
          body: [
            "A word for a man is он, even if it ends in -а or -я: па́па, де́душка, дя́дя. A woman is она́.",
            "A few words end in -мя and are оно́: и́мя (name) is the one you know.",
          ],
          examples: [
            { ru: "Мой па́па до́ма.", tr: "moy PA-pa DO-ma", en: "My dad is at home." },
            { ru: "Моё и́мя — А́нна.", tr: "ma-YO EE-mya AN-na", en: "My name is Anna." },
          ],
        },
      },
      {
        heading: "Why it matters",
        card: {
          body: ["Gender decides the form of almost every word that goes with a noun. You already use it with мой, оди́н and вот он."],
          table: {
            head: ["", "он", "она́", "оно́"],
            rows: [
              ["my", "мой стол", "моя́ ко́мната", "моё окно́"],
              ["one", "оди́н стол", "одна́ ко́мната", "одно́ окно́"],
              ["here it is", "вот он", "вот она́", "вот оно́"],
            ],
          },
          rule: "Consonant = он, -а/-я = она́, -о/-е = оно́. Words in -ь: learn the gender with the word.",
        },
      },
    ],
    practice: GENDER,
    practiceCount: 10,
  },
  {
    slug: "pronouns",
    level: "A1",
    category: "Pronouns",
    title: "Personal pronouns",
    tag: "я",
    summary: "I, you, he, she, it, we, they, and the “me, him, her” forms in Меня́ зову́т.",
    days: [8, 17],
    sections: [
      {
        heading: "The eight pronouns",
        card: {
          body: [
            "Он and она́ also mean “it” for things, following the noun's gender: a table is он, a room is она́.",
          ],
          table: {
            head: ["Russian", "English"],
            rows: [
              ["я", "I"],
              ["ты", "you (one friend)"],
              ["он · она́ · оно́", "he · she · it"],
              ["мы", "we"],
              ["вы", "you (formal, or several people)"],
              ["они́", "they"],
            ],
          },
          examples: [
            { ru: "Где стол? — Вот он.", tr: "gdye stol? vot on", en: "Where's the table? Here it is." },
            { ru: "Где ма́ма? — Вот она́.", tr: "gdye MA-ma? vot a-NA", en: "Where's mom? Here she is." },
          ],
        },
      },
      {
        heading: "Me, you, him: the name phrase",
        card: {
          body: [
            "Меня́ зову́т literally means “they call me”. To talk about someone else, swap меня́ for the right form.",
            "You will meet these forms again in A2 as the accusative case. For now, learn them in this one phrase.",
          ],
          table: {
            head: ["Person", "Name phrase", "Meaning"],
            rows: [
              ["я", "меня́ зову́т", "my name is"],
              ["ты", "тебя́ зову́т", "your name is"],
              ["он", "его́ зову́т", "his name is"],
              ["она́", "её зову́т", "her name is"],
              ["вы", "вас зову́т", "your name is (formal)"],
            ],
          },
          rule: "Как вас зову́т? to a stranger, Как тебя́ зову́т? to a friend.",
        },
      },
    ],
    practice: VOT,
    practiceCount: 8,
  },
  {
    slug: "kto-chto",
    level: "A1",
    category: "Building sentences",
    title: "Кто, что and не",
    tag: "кто?",
    summary: "Who or what, and how to say “not”.",
    days: [9],
    sections: [
      {
        heading: "Кто for the living, что for things",
        card: {
          body: [
            "Russian asks кто? (who) about people and animals, and что? (what) about things and ideas. So a dog is кто, which surprises English speakers.",
            "Что is said “shto”.",
          ],
          examples: [
            { ru: "Кто э́то? — Э́то студе́нт.", tr: "kto E-ta? E-ta stu-DYENT", en: "Who is this? This is a student." },
            { ru: "Кто э́то? — Э́то соба́ка.", tr: "kto E-ta? E-ta sa-BA-ka", en: "Who is this? It's a dog." },
            { ru: "Что э́то? — Э́то кни́га.", tr: "shto E-ta? E-ta KNEE-ga", en: "What is this? This is a book." },
          ],
          soundTips: true,
        },
      },
      {
        heading: "Не: not",
        card: {
          body: [
            "Put не right before the word you are saying “not” about. Usually that's the verb, or the noun after э́то.",
            "Нет is “no” as an answer: Нет, э́то не кот.",
          ],
          examples: [
            { ru: "Э́то не кот.", tr: "E-ta ni kot", en: "This is not a cat." },
            { ru: "Я не понима́ю.", tr: "ya ni pa-ni-MA-yu", en: "I don't understand." },
            { ru: "Нет, я не студе́нт.", tr: "nyet, ya ni stu-DYENT", en: "No, I'm not a student." },
          ],
          rule: "Кто = people and animals. Что = things. Не goes right before what it denies.",
        },
      },
    ],
    practice: WHO_WHAT,
    practiceCount: 8,
  },
  {
    slug: "people",
    level: "A1",
    category: "Nouns",
    title: "Men's and women's words",
    tag: "-ка",
    summary: "Nationalities, students and jobs: when Russian has two words, and when one does for everyone.",
    days: [10, 27],
    sections: [
      {
        heading: "Two forms",
        card: {
          body: [
            "Many words for people have a man's form and a woman's form. The woman's form usually adds -ка, -ница or -щица.",
            "Nationality words like ру́сский are adjectives, so they change their ending instead: ру́сский, ру́сская.",
          ],
          table: {
            head: ["", "Man (он)", "Woman (она́)"],
            rows: [
              ["Swede", "швед", "шве́дка"],
              ["Student", "студе́нт", "студе́нтка"],
              ["Russian", "ру́сский", "ру́сская"],
              ["Teacher", "учи́тель", "учи́тельница"],
              ["Waiter", "официа́нт", "официа́нтка"],
              ["Shop assistant", "продаве́ц", "продавщи́ца"],
              ["Friend", "друг", "подру́га"],
            ],
          },
        },
      },
      {
        heading: "One word for everyone",
        card: {
          body: [
            "Many professions, especially newer ones and ones from other languages, have just one form: она́ инжене́р, она́ юри́ст, она́ программи́ст, она́ врач.",
            "Made-up women's forms for these (like врачи́ха) sound casual or even rude, so stick to the one word.",
          ],
          examples: [
            { ru: "Она́ инжене́р.", tr: "a-NA in-zhi-NYER", en: "She is an engineer." },
            { ru: "Моя́ сестра́ — врач.", tr: "ma-YA sis-TRA vrach", en: "My sister is a doctor." },
          ],
          rule: "Talking about yourself? Pick the form that fits you.",
        },
      },
    ],
    practice: PEOPLE,
    practiceCount: 8,
  },
  {
    slug: "have",
    level: "A1",
    category: "Building sentences",
    title: "У меня́ есть: I have",
    tag: "у",
    summary: "Russian doesn't “have” things: things are “at” you.",
    days: [13],
    sections: [
      {
        heading: "At me, there is",
        card: {
          body: [
            "У меня́ есть брат literally means “at me there is a brother”. The thing you have is the subject, so it stays in its dictionary form.",
            "To ask, use the same words with a rising voice. The short answer is Да, есть.",
          ],
          examples: [
            { ru: "У меня́ есть брат.", tr: "u mi-NYA yest' brat", en: "I have a brother." },
            { ru: "У тебя́ есть соба́ка? — Да, есть.", tr: "u ti-BYA yest' sa-BA-ka? da, yest'", en: "Do you have a dog? Yes, I do." },
          ],
        },
      },
      {
        heading: "Everyone's form",
        card: {
          body: [
            "After у, the pronoun changes. Notice the н in него́, неё and них: it's added whenever these words follow a little word like у.",
          ],
          table: {
            head: ["Person", "I have…", "Meaning"],
            rows: [
              ["я", "у меня́ есть", "I have"],
              ["ты", "у тебя́ есть", "you have"],
              ["он", "у него́ есть", "he has"],
              ["она́", "у неё есть", "she has"],
              ["мы", "у нас есть", "we have"],
              ["вы", "у вас есть", "you have (formal)"],
              ["они́", "у них есть", "they have"],
            ],
          },
          rule: "У + меня́ / тебя́ / него́ / неё / нас / вас / них + есть + the thing.",
        },
      },
      {
        heading: "Coming later: “I don't have”",
        card: {
          body: [
            "“I don't have a brother” is У меня́ нет бра́та. The noun changes its ending after нет. That ending is the genitive case, which you will learn in A2.",
          ],
        },
      },
    ],
    practice: HAVE,
    practiceCount: 7,
  },
  {
    slug: "possessive",
    level: "A1",
    category: "Pronouns",
    title: "My, your, his: possessives",
    tag: "мой",
    summary: "мой, твой, наш, ваш change with the thing; его́, её, их never change.",
    days: [14, 15],
    sections: [
      {
        heading: "They follow the thing, not you",
        card: {
          body: [
            "The word for “my” changes to match the gender of the thing you own: мой for он-words, моя́ for она́-words, моё for оно́-words, мои́ for more than one.",
            "It doesn't matter who owns it. A woman says мой брат, because брат is он.",
          ],
          table: {
            head: ["", "он", "она́", "оно́", "plural"],
            rows: [
              ["my", "мой", "моя́", "моё", "мои́"],
              ["your (informal)", "твой", "твоя́", "твоё", "твои́"],
              ["our", "наш", "на́ша", "на́ше", "на́ши"],
              ["your (formal or plural)", "ваш", "ва́ша", "ва́ше", "ва́ши"],
            ],
          },
          examples: [
            { ru: "мой брат · моя́ сестра́ · моё окно́ · мои́ де́ти", tr: "moy brat · ma-YA sis-TRA · ma-YO ak-NO · ma-EE DYE-ti", en: "my brother · my sister · my window · my children" },
          ],
        },
      },
      {
        heading: "His, her, their never change",
        card: {
          body: [
            "его́ (his), её (her) and их (their) are the same with every noun. They follow the owner, like in English.",
            "его́ is said yi-VO: г is said like в here.",
          ],
          table: {
            head: ["", "Owner", "Example"],
            rows: [
              ["his", "его́", "его́ брат · его́ сестра́ · его́ де́ти"],
              ["her", "её", "её брат · её сестра́ · её де́ти"],
              ["their", "их", "их брат · их сестра́ · их де́ти"],
            ],
          },
          rule: "мой, твой, наш, ваш look at the thing. его́, её, их look at the owner.",
          soundTips: true,
        },
      },
    ],
    practice: POSSESSIVE,
    practiceCount: 10,
  },
  {
    slug: "plural",
    level: "A1",
    category: "Nouns",
    title: "Plurals",
    tag: "-ы",
    summary: "-ы, -и, -а or -я, the spelling rule that decides, and the few plurals to learn by heart.",
    days: [16],
    sections: [
      {
        heading: "The four endings",
        card: {
          body: ["The plural depends on the ending and gender of the noun. Most of the time, it's -ы or -и."],
          table: {
            head: ["Singular ends in", "Plural", "Examples"],
            rows: [
              ["a consonant (он)", "+ ы", "стол → столы́ · студе́нт → студе́нты"],
              ["-а (она́)", "-а → -ы", "ко́мната → ко́мнаты · ма́ма → ма́мы"],
              ["-я, -й, -ь", "→ -и", "музе́й → музе́и · неде́ля → неде́ли"],
              ["-о (оно́)", "-о → -а", "окно́ → о́кна · сло́во → слова́"],
              ["-е (оно́)", "-е → -я", "мо́ре → моря́"],
            ],
          },
        },
      },
      {
        heading: "The seven-letter spelling rule",
        card: {
          body: [
            "After г, к, х, ж, ш, ч and щ, Russian never writes ы. It writes и instead. This rule is about spelling only, and it shows up all over the grammar.",
          ],
          examples: [
            { ru: "кни́га → кни́ги", tr: "KNEE-ga → KNEE-gi", en: "Book → books" },
            { ru: "ру́чка → ру́чки", tr: "RUCH-ka → RUCH-ki", en: "Pen → pens" },
            { ru: "ключ → ключи́", tr: "klyuch → klyu-CHEE", en: "Key → keys" },
          ],
        },
      },
      {
        heading: "Learn these as words",
        card: {
          body: ["A few very common nouns have their own plural. Learn them together, like a pair."],
          table: {
            head: ["One", "Many", "Meaning"],
            rows: [
              ["ребёнок", "де́ти", "child → children"],
              ["друг", "друзья́", "friend → friends"],
              ["брат", "бра́тья", "brother → brothers"],
              ["челове́к", "лю́ди", "person → people"],
            ],
          },
          rule: "Consonant or -а → -ы. After г к х ж ш ч щ, and for -я, -й, -ь → -и. -о → -а.",
        },
      },
    ],
    practice: [...PLURAL, ...PLURAL_MORE],
    practiceCount: 10,
  },
  {
    slug: "numbers",
    level: "A1",
    category: "Numbers",
    title: "Numbers from 0 to 1000",
    tag: "123",
    summary: "Ten words, two patterns, two oddballs: every number up to a hundred.",
    days: [19, 20, 23],
    sections: [
      {
        heading: "0 to 10",
        card: {
          body: [
            "These are the building blocks. Learn them until you can count without thinking.",
          ],
          table: {
            head: ["", "", "", ""],
            rows: [
              ["0 ноль", "1 оди́н", "2 два", "3 три"],
              ["4 четы́ре", "5 пять", "6 шесть", "7 семь"],
              ["8 во́семь", "9 де́вять", "10 де́сять", ""],
            ],
          },
        },
      },
      {
        heading: "Two patterns, two oddballs",
        card: {
          body: [
            "11 to 19 end in -надцать, which means “on ten”: оди́ннадцать is “one-on-ten”.",
            "20 and 30 end in -дцать, 50 to 80 end in -десят. 40 and 90 are the odd ones out: со́рок and девяно́сто.",
            "Bigger numbers work like English: три́дцать пять is 35. And дц is always said as a single ц.",
          ],
          table: {
            head: ["", "Pattern", "Examples"],
            rows: [
              ["11–19", "-надцать", "оди́ннадцать · двена́дцать · пятна́дцать"],
              ["20, 30", "-дцать", "два́дцать · три́дцать"],
              ["50–80", "-десят", "пятьдеся́т · шестьдеся́т · се́мьдесят"],
              ["40, 90", "irregular", "со́рок · девяно́сто"],
              ["100, 1000", "", "сто · ты́сяча"],
            ],
          },
        },
      },
      {
        heading: "One and two change",
        card: {
          body: [
            "Оди́н changes with gender, like мой: оди́н брат, одна́ сестра́, одно́ окно́. Два becomes две with она́-words: две сестры́.",
            "When you simply count, use оди́н and два.",
          ],
          table: {
            head: ["", "он", "она́", "оно́"],
            rows: [
              ["one", "оди́н", "одна́", "одно́"],
              ["two", "два", "две", "два"],
            ],
          },
          rule: "Tens + ones, like English. Оди́н/одна́/одно́ and два/две follow the noun.",
          soundTips: true,
        },
      },
    ],
    practice: [...DIGITS_10, ...DIGITS_100],
    practiceCount: 10,
  },
  {
    slug: "counting",
    level: "A1",
    category: "Numbers",
    title: "Numbers with nouns: рубль, рубля́, рубле́й",
    tag: "₽",
    summary: "After a number the noun changes, and the last word of the number decides how.",
    days: [21],
    sections: [
      {
        heading: "Look at the last word",
        card: {
          body: [
            "After 1, the noun stays as it is. After 2, 3 and 4 it takes one ending. After 5 and up it takes another.",
            "Only the last word of the number counts: два́дцать оди́н рубль, три́дцать три рубля́.",
            "11 to 14 are the exception: they end in -надцать, so they take the 5+ form.",
          ],
          table: {
            head: ["Number ends in", "рубль", "стол", "ко́мната"],
            rows: [
              ["1 (not 11)", "оди́н рубль", "оди́н стол", "одна́ ко́мната"],
              ["2, 3, 4 (not 12–14)", "два рубля́", "два стола́", "две ко́мнаты"],
              ["0, 5–20, and the rest", "пять рубле́й", "пять столо́в", "пять ко́мнат"],
            ],
          },
        },
      },
      {
        heading: "Why it works like this",
        card: {
          body: [
            "After 2–4 the noun is in the genitive singular, after 5 and up in the genitive plural. You will learn the genitive case properly in A2.",
            "For now, the forms you need most are рубль, рубля́, рубле́й. Learn them as a set of three.",
          ],
          rule: "1 = рубль · 2–4 = рубля́ · 5+ (and 11–14) = рубле́й.",
        },
      },
    ],
    practice: ROUBLES,
    practiceCount: 8,
  },
  {
    slug: "verbs",
    level: "A1",
    category: "Verbs",
    title: "Present tense: the two verb groups",
    tag: "-ю",
    summary: "One form per person, two patterns, and the few verbs that bend the rules.",
    days: [25, 26],
    sections: [
      {
        heading: "How Russian verbs work",
        card: {
          body: [
            "The dictionary form ends in -ть: рабо́тать (to work). To use the verb, drop the ending and add one for the person: я рабо́таю, ты рабо́таешь.",
            "Russian has one present tense. Я чита́ю means “I read”, “I'm reading” and “I do read”. There is no separate -ing form.",
            "Because the ending shows the person, the pronoun is sometimes dropped in speech: Понима́ю! (I understand!).",
          ],
          examples: [
            { ru: "Я чита́ю.", tr: "ya chi-TA-yu", en: "I read. / I'm reading." },
            { ru: "Что ты де́лаешь?", tr: "shto ty DYE-la-ish", en: "What are you doing?" },
          ],
        },
      },
      {
        heading: "Group I: -ать verbs",
        card: {
          body: [
            "Nearly every verb ending in -ать or -ять follows this pattern. The stress stays where it is in the dictionary form.",
          ],
          table: {
            head: ["", "рабо́тать", "чита́ть", "знать"],
            rows: [
              ["я", "рабо́таю", "чита́ю", "зна́ю"],
              ["ты", "рабо́таешь", "чита́ешь", "зна́ешь"],
              ["он / она́", "рабо́тает", "чита́ет", "зна́ет"],
              ["мы", "рабо́таем", "чита́ем", "зна́ем"],
              ["вы", "рабо́таете", "чита́ете", "зна́ете"],
              ["они́", "рабо́тают", "чита́ют", "зна́ют"],
            ],
          },
          rule: "-ю · -ешь · -ет · -ем · -ете · -ют",
        },
      },
      {
        heading: "Group II: -ить verbs",
        card: {
          body: [
            "Verbs ending in -ить, and some in -еть, use и instead of е, and -ят instead of -ют.",
            "Two things to notice: люби́ть adds an л in the я-form (люблю́), and in some verbs the stress moves after the я-form (учу́, у́чишь).",
          ],
          table: {
            head: ["", "говори́ть", "смотре́ть", "люби́ть"],
            rows: [
              ["я", "говорю́", "смотрю́", "люблю́"],
              ["ты", "говори́шь", "смо́тришь", "лю́бишь"],
              ["он / она́", "говори́т", "смо́трит", "лю́бит"],
              ["мы", "говори́м", "смо́трим", "лю́бим"],
              ["вы", "говори́те", "смо́трите", "лю́бите"],
              ["они́", "говоря́т", "смо́трят", "лю́бят"],
            ],
          },
          rule: "-ю · -ишь · -ит · -им · -ите · -ят",
        },
      },
      {
        heading: "Spelling after ж, ш, ч, щ",
        card: {
          body: [
            "After ж, ш, ч and щ, Russian writes у and а instead of ю and я. So the endings look different, but the pattern is the same.",
          ],
          examples: [
            { ru: "учи́ть → я учу́, они́ у́чат", tr: "u-CHEET' → ya u-CHU, a-NEE U-chat", en: "To learn → I learn, they learn" },
            { ru: "писа́ть → я пишу́, они́ пи́шут", tr: "pi-SAT' → ya pi-SHU, a-NEE PEE-shut", en: "To write → I write, they write" },
          ],
        },
      },
      {
        heading: "Irregular: писа́ть",
        card: {
          body: [
            "Писа́ть looks like Group I, but с turns into ш in every form and the endings are -у / -ут. Learn it as it is: you'll use it a lot.",
          ],
          table: {
            head: ["", "писа́ть"],
            rows: [
              ["я", "пишу́"],
              ["ты", "пи́шешь"],
              ["он / она́", "пи́шет"],
              ["мы", "пи́шем"],
              ["вы", "пи́шете"],
              ["они́", "пи́шут"],
            ],
          },
        },
      },
      {
        heading: "Which group is it?",
        card: {
          body: [
            "From the dictionary form: -ать and -ять are almost always Group I. -ить is almost always Group II. -еть can be either (смотре́ть is II), so learn those with the я and ты forms.",
            "A good habit for every new verb: learn three forms. The dictionary form, я, and ты. From ты you can build all the rest.",
          ],
          examples: [
            { ru: "говори́ть — говорю́ — говори́шь", tr: "ga-va-REET' — ga-va-RYU — ga-va-REESH", en: "To speak — I speak — you speak" },
            { ru: "писа́ть — пишу́ — пи́шешь", tr: "pi-SAT' — pi-SHU — PEE-shish", en: "To write — I write — you write" },
          ],
          rule: "Learn every verb as three forms: говори́ть, говорю́, говори́шь.",
        },
      },
      {
        heading: "Common mistakes",
        card: {
          body: ["The four slips almost every learner makes in the first weeks."],
          table: {
            head: ["Not this", "But this", "Why"],
            rows: [
              ["я говори́ть", "я говорю́", "After a person, never the dictionary form."],
              ["он чита́ешь", "он чита́ет", "-ешь is only for ты."],
              ["они́ говоря́ют", "они́ говоря́т", "Group II ends in -ят, not -ют."],
              ["я пиша́ю", "я пишу́", "писа́ть is irregular."],
            ],
          },
        },
      },
    ],
    practice: FORMS_ALL,
    practiceCount: 12,
  },
  {
    slug: "questions",
    level: "A1",
    category: "Building sentences",
    title: "Asking questions",
    tag: "?",
    summary: "Yes/no questions with your voice, and the question words that start the rest.",
    days: [9, 10, 28],
    sections: [
      {
        heading: "Yes or no: use your voice",
        card: {
          body: [
            "Russian has no “do” or “does” for questions. Вы рабо́таете. is “You work.” Вы рабо́таете? is “Do you work?” Same words; only the melody changes.",
            "Raise your voice sharply on the word you are asking about, then drop it. Ты зна́ешь? rises on зна́.",
          ],
          examples: [
            { ru: "Вы говори́те по-англи́йски?", tr: "vy ga-va-REE-tye pa-an-GLEEY-ski", en: "Do you speak English?" },
            { ru: "Э́то твой брат?", tr: "E-ta tvoy brat", en: "Is that your brother?" },
          ],
        },
      },
      {
        heading: "Question words",
        card: {
          body: [
            "With a question word, put it first. The voice stays mostly flat and falls at the end.",
          ],
          table: {
            head: ["Word", "Meaning", "Example"],
            rows: [
              ["кто", "who", "Кто э́то?"],
              ["что", "what", "Что э́то?"],
              ["где", "where", "Где кио́ск?"],
              ["отку́да", "where from", "Отку́да вы?"],
              ["как", "how", "Как дела́?"],
              ["ско́лько", "how much, how many", "Ско́лько сто́ит?"],
              ["кем", "as whom (jobs)", "Кем вы рабо́таете?"],
            ],
          },
        },
      },
      {
        heading: "And you?",
        card: {
          body: [
            "А at the start of a question means “and” or “what about”: А ты? (And you?), А где ма́ма? (And where's mom?). It's one of the most useful words in a conversation.",
          ],
          rule: "No question word: same words, rising voice. Question word: it goes first.",
        },
      },
    ],
    practice: QUESTIONS,
    practiceCount: 7,
  },
  {
    slug: "languages",
    level: "A1",
    category: "Building sentences",
    title: "Talking about languages",
    tag: "по-",
    summary: "ру́сский or по-ру́сски? It depends on the verb.",
    days: [11, 26],
    sections: [
      {
        heading: "Two forms",
        card: {
          body: [
            "ру́сский (язы́к) is the name of the language: Russian. по-ру́сски means “in Russian” and describes how you do something.",
            "You speak, understand, read and write по-ру́сски. You learn and know ру́сский.",
          ],
          table: {
            head: ["Verb", "Form", "Example"],
            rows: [
              ["говори́ть", "по-ру́сски", "Я говорю́ по-ру́сски."],
              ["понима́ть", "по-ру́сски", "Ты понима́ешь по-шве́дски?"],
              ["чита́ть, писа́ть", "по-ру́сски", "Он пи́шет по-англи́йски."],
              ["учи́ть", "ру́сский", "Я учу́ ру́сский."],
              ["знать", "ру́сский", "Она́ зна́ет англи́йский."],
            ],
          },
          examples: [
            { ru: "Как по-ру́сски “book”?", tr: "kak pa-RU-ski book", en: "How do you say “book” in Russian?" },
            { ru: "Я немно́го говорю́ по-ру́сски.", tr: "ya nim-NO-ga ga-va-RYU pa-RU-ski", en: "I speak a little Russian." },
          ],
          rule: "Doing something in a language: по-ру́сски. Learning or knowing it: ру́сский.",
        },
      },
    ],
    practice: LANGUAGES,
    practiceCount: 6,
  },
  {
    slug: "adverbs",
    level: "A1",
    category: "Building sentences",
    title: "How and how often",
    tag: "ча́сто",
    summary: "Little words that never change: where to put ча́сто, всегда́, хорошо́ and пло́хо.",
    days: [29],
    sections: [
      {
        heading: "Right before the verb",
        card: {
          body: [
            "Words for how often and how well usually go right before the verb: я ча́сто чита́ю, он пло́хо пи́шет.",
            "сейча́с (now) and иногда́ (sometimes) can also start the sentence.",
            "These words never change their form.",
          ],
          table: {
            head: ["Word", "Meaning", "Example"],
            rows: [
              ["всегда́", "always", "Я всегда́ рабо́таю."],
              ["ча́сто", "often", "Мы ча́сто чита́ем."],
              ["иногда́", "sometimes", "Иногда́ я смотрю́ фи́льмы."],
              ["хорошо́", "well", "Он хорошо́ говори́т по-ру́сски."],
              ["пло́хо", "badly", "Я пло́хо пишу́."],
              ["немно́го", "a little", "Я немно́го понима́ю."],
              ["сейча́с", "now", "Сейча́с я до́ма."],
            ],
          },
          rule: "How often and how well → right before the verb.",
          soundTips: true,
        },
      },
    ],
    practice: ABOUT_ME,
    practiceCount: 6,
  },
];

export function getTopic(slug: string): GrammarTopic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

/** Lesson grammar steps → the topic that goes deeper. Keyed "day:stepId". */
export const STEP_TOPICS: Record<string, string> = {
  "4:stress": "stress",
  "4:endings": "consonants",
  "5:ty-vy": "ty-vy",
  "7:no-is": "no-be",
  "8:gender": "gender",
  "8:pronouns": "pronouns",
  "9:kto-chto": "kto-chto",
  "10:man-woman": "people",
  "11:lost": "languages",
  "13:have": "have",
  "14:possessive": "possessive",
  "15:his-her": "possessive",
  "16:plural": "plural",
  "17:names": "pronouns",
  "19:one": "numbers",
  "20:patterns": "numbers",
  "21:roubles": "counting",
  "23:ears": "numbers",
  "25:pattern": "verbs",
  "26:pattern": "verbs",
  "27:jobs": "people",
  "28:questions": "questions",
  "29:adverbs": "adverbs",
};
