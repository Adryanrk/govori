import type { Progress } from "./progress";

export type Strength = "new" | "learning" | "strong";

/** Box 3 and up (a week or more between reviews) counts as strong. */
export const STRONG_BOX = 3;

export function strength(p: Progress, id: string): Strength {
  const s = p.itemStats[id];
  if (!s) return "new";
  return s.box >= STRONG_BOX ? "strong" : "learning";
}
