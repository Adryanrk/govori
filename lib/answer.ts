// Checking typed English answers fairly: several meanings, small typos and
// little words like "to" and "the" don't cost you a point.

const CONTRACTIONS: [RegExp, string][] = [
  [/\bi'm\b/g, "i am"],
  [/\bit's\b/g, "it is"],
  [/\bwhat's\b/g, "what is"],
  [/\bdon't\b/g, "do not"],
  [/\bdoesn't\b/g, "does not"],
  [/\bcan't\b/g, "can not"],
  [/\bcannot\b/g, "can not"],
  [/\bok\b/g, "okay"],
  [/\bmum\b/g, "mom"],
  [/\bcolour\b/g, "color"],
];

/** "To  Speak!" → "speak" */
export function normalizeEn(s: string): string {
  let t = s.toLowerCase().replace(/[’‘`]/g, "'").trim();
  for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
  t = t
    .replace(/[.!?¿¡"“”:;]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(to|a|an|the) /, "")
    .trim();
  return t;
}

/** Every accepted answer for a meaning like "may I? Is it okay?" or "teacher (a woman)". */
export function acceptedAnswers(en: string): string[] {
  const out = new Set<string>();
  const withoutNotes = en.replace(/\([^)]*\)/g, " ");
  const add = (x: string) => {
    const n = normalizeEn(x);
    if (n) out.add(n);
  };
  add(en.replace(/[()]/g, " "));
  add(withoutNotes);
  withoutNotes.split(/[,;/?]| or /i).forEach(add);
  // Things inside brackets that are a meaning on their own: "card, map" handled above; "(money back)" is a note.
  return [...out];
}

function distance(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

export type EnResult = "right" | "typo" | "wrong";

/** Right, right-with-a-typo, or wrong. */
export function checkEnglish(typed: string, en: string): EnResult {
  const t = normalizeEn(typed);
  if (!t) return "wrong";
  const answers = acceptedAnswers(en);
  if (answers.includes(t)) return "right";
  for (const a of answers) {
    const allowed = a.length >= 8 ? 2 : a.length >= 4 ? 1 : 0;
    if (allowed && distance(t, a) <= allowed) return "typo";
  }
  return "wrong";
}
