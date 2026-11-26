// The vocabulary section: every word of a level, in units you can practise
// by typing. A1 follows the course week by week (official TORFL minimum ≈ 780 words).

import { A1_WORDLIST } from "./a1-wordlist";
import { DAYS, WEEKS, getItem, type Word } from "./days";
import type { Level } from "./grammar";

export type VocabLevel = {
  level: Level;
  torfl: string;
  /** Size of the official TORFL word minimum (approximate). */
  words: number;
  description: string;
  /** For levels not written yet: the themes they will cover. */
  plan?: string[];
};

export const VOCAB_LEVELS: VocabLevel[] = [
  {
    level: "A1",
    torfl: "ТЭУ",
    words: 780,
    description:
      "The words of everyday survival: greetings, family, numbers, food, places, time and getting around. Enough to introduce yourself, shop, order and ask the way.",
  },
  {
    level: "A2",
    torfl: "ТБУ",
    words: 1300,
    description: "Daily life in more detail: work and study, health, travel, the weather, feelings and opinions.",
    plan: ["Work and study", "Health and the body", "Travel and holidays", "Weather and seasons", "Feelings and opinions", "Shopping and clothes"],
  },
  {
    level: "B1",
    torfl: "ТРКИ-1",
    words: 2300,
    description: "Enough to live in Russian: news, culture, society, the workplace and abstract ideas.",
    plan: ["News and media", "Culture and the arts", "Society", "The workplace", "Nature and the environment"],
  },
  {
    level: "B2",
    torfl: "ТРКИ-2",
    words: 10000,
    description: "A big jump: the vocabulary of newspapers, professional life and serious conversation. Most words here you will first meet when reading.",
    plan: ["Politics and economics", "Science and technology", "Law and institutions", "Word families and roots"],
  },
  {
    level: "C1",
    torfl: "ТРКИ-3",
    words: 12000,
    description: "Academic and professional Russian, idiom and style.",
    plan: ["Academic vocabulary", "Idioms", "Style and register"],
  },
  {
    level: "C2",
    torfl: "ТРКИ-4",
    words: 20000,
    description: "Near-native range, including literature, slang and specialist language.",
    plan: ["Literary language", "Slang and colloquial speech", "Specialist fields"],
  },
];

export type VocabUnit = {
  id: string;
  level: Level;
  week: number;
  title: string;
  description: string;
  words: Word[];
  /** True when a lesson already teaches these words (with pronunciation guides). */
  inLessons: boolean;
};

export type VocabBlock = { title: string; description: string; weeks: [number, number] };

/** A1 in four blocks of four weeks. */
export const A1_BLOCKS: VocabBlock[] = [
  { title: "First steps", description: "Sounds, greetings, family and numbers.", weeks: [1, 4] },
  { title: "Everyday basics", description: "Work, the city, describing things and food.", weeks: [5, 8] },
  { title: "Time and movement", description: "The past, having, going places and what you like.", weeks: [9, 12] },
  { title: "Your life", description: "Free time, the future, errands and your day.", weeks: [13, 16] },
];

const DESCRIPTIONS: Record<number, string> = {
  1: "Your first words, picked to practise the alphabet: short, common and easy to say.",
  2: "Names, where you are from, he and she, and the phrases that save you when you are lost.",
  3: "Family, friends and the people around you.",
  4: "Numbers from zero to a thousand, prices and paying.",
  5: "Your first verbs, languages, jobs, and how often you do things.",
  6: "The city: places, buildings and finding your way.",
  7: "Describing things: size, colour, new and old, good and bad.",
  8: "Food and drink, and ordering in a café or a shop.",
  9: "Days, times and what you did yesterday.",
  10: "What you have and don't have, and how much of it.",
  11: "Getting around: transport, travel and where you are going.",
  12: "What you like, how old you are, and what you need or may do.",
  13: "Free time, sport and doing things with other people.",
  14: "Plans and the future: what you will do.",
  15: "Errands: the doctor, the post office, the bank.",
  16: "Your daily routine, and the words that join sentences into a story.",
};

function lessonWords(week: number): Word[] {
  const ids = new Set<string>();
  DAYS.filter((d) => d.week === week).forEach((d) =>
    d.steps.forEach((s) => {
      if (s.type === "cards") s.items.forEach((i) => ids.add(i));
    })
  );
  return [...ids].map((id) => getItem(id)).filter((i): i is Word => i?.kind === "word");
}

function plannedWords(week: number): Word[] {
  const plan = A1_WORDLIST.find((w) => w.week === week);
  if (!plan) return [];
  return plan.words
    .map((pair) => getItem(`w-${pair.split("|")[0].replace(/́/g, "").toLowerCase()}`))
    .filter((i): i is Word => i?.kind === "word");
}

export const VOCAB_UNITS: VocabUnit[] = Array.from({ length: 16 }, (_, i) => i + 1).map((week) => {
  const taught = lessonWords(week);
  const inLessons = taught.length > 0;
  const plan = A1_WORDLIST.find((w) => w.week === week);
  const title = WEEKS.find((w) => w.n === week && w.days.length)?.title ?? plan?.title ?? `Week ${week}`;
  return {
    id: `a1-w${String(week).padStart(2, "0")}`,
    level: "A1" as Level,
    week,
    title,
    description: DESCRIPTIONS[week] ?? "",
    words: inLessons ? taught : plannedWords(week),
    inLessons,
  };
});

export function getUnit(id: string): VocabUnit | undefined {
  return VOCAB_UNITS.find((u) => u.id === id);
}

export const A1_WORD_COUNT = VOCAB_UNITS.reduce((n, u) => n + u.words.length, 0);
