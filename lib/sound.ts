// "Why does it sound like that?" — short notes for words whose spelling and
// sound differ because of a regular Russian sound rule.

const VOICED_TO_VOICELESS: Record<string, string> = { б: "п", в: "ф", г: "к", д: "т", ж: "ш", з: "с" };
const VOICELESS = "кпстфхцчшщ";
const VOICELESS_TO_VOICED: Record<string, string> = { п: "б", ф: "в", к: "г", т: "д", ш: "ж", с: "з" };
/** в is the one voiced consonant that doesn't make the one before it voiced (свой, твой). */
const VOICING = "бгджз";

/** Hand-written notes for words that break the pattern. */
const SPECIAL: Record<string, string> = {
  здравствуйте: "The first в is silent: “ZDRA-stvuy-tye”. Russians often shorten it even more.",
  чувствовать: "The first в is silent.",
  солнце: "The л is silent: “SON-tse”.",
  сердце: "The д is silent: “SER-tse”.",
  лёгкий: "г before к is said like х: “LYOKH-kiy”.",
  мягкий: "г before к is said like х: “MYAKH-kiy”.",
};

const PREPOSITIONS = new Set(["из", "без", "под", "над", "перед", "через"]);

/** Words where г is said as в (the -ого / -его pattern). */
const G_AS_V = new Set(["сегодня", "его", "ничего", "чего", "кого", "того", "всего", "моего", "твоего", "нашего", "вашего"]);

/** Words where ч is said as ш. */
const CH_AS_SH = new Set(["что", "чтобы", "конечно", "скучно"]);

/**
 * One short explanation, or undefined when the word sounds as it is spelled.
 * Only the first rule that applies is returned, to keep cards calm.
 */
export function soundNote(ru: string): string | undefined {
  const words = ru
    .replace(/́/g, "")
    .toLowerCase()
    .split(/[^а-яё-]+/)
    .flatMap((w) => w.split("-"))
    .filter(Boolean);

  for (const w of words) {
    if (SPECIAL[w]) return SPECIAL[w];
    if (G_AS_V.has(w)) return `In ${w}, г is said like в. The ending -ого / -его always sounds like “-ovo / -yevo”.`;
    if (CH_AS_SH.has(w)) return `In ${w}, ч is said like ш.`;
  }
  for (const w of words) {
    if (w.includes("дц")) return "дц is said as one ц: “-tsat'”, not “-d-tsat'”.";
    const shch = w.match(/[жзс]ч/);
    if (shch) return `${shch[0]} is said like щ (a long, soft “shch”).`;
  }
  for (const w of words) {
    // Voiced consonant right before a voiceless one: в+с in всегда́, д+с in шве́дский.
    for (let i = 0; i < w.length - 1; i++) {
      const a = w[i];
      if (VOICED_TO_VOICELESS[a] && VOICELESS.includes(w[i + 1])) {
        return `${a} before ${w[i + 1]} is said like ${VOICED_TO_VOICELESS[a]}: the next sound pulls it along.`;
      }
    }
    // Voiceless consonant right before a voiced one (not в): сда́ча → “ZDA-cha”.
    for (let i = 0; i < w.length - 1; i++) {
      const a = w[i];
      if (VOICELESS_TO_VOICED[a] && VOICING.includes(w[i + 1])) {
        return `${a} before ${w[i + 1]} is said like ${VOICELESS_TO_VOICED[a]}: the next sound pulls it along.`;
      }
    }
    // Voiced consonant at the very end of a word: друг → “druk”. Short prepositions (из, без, под…)
    // join the next word instead, so they only change before a voiceless sound: из Шве́ции → “is”.
    const last = w[w.length - 1];
    const next = words[words.indexOf(w) + 1];
    const joinsNext = PREPOSITIONS.has(w) && !(next && VOICELESS.includes(next[0]));
    if (w.length > 1 && VOICED_TO_VOICELESS[last] && !joinsNext) {
      return `At the end of a word, ${last} is said like ${VOICED_TO_VOICELESS[last]}.`;
    }
  }
  return undefined;
}
