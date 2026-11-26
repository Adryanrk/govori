"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { SpeakButton } from "@/components/SpeakButton";
import { Icon, Ru } from "@/components/ui";
import { WordDrill, type Direction, type DrillQuestion } from "@/components/WordDrill";
import { VOCAB_UNITS, getUnit } from "@/content/vocab";
import { dateKey, dueItemIds, load, useProgress, type Progress } from "@/lib/progress";
import { shuffle } from "@/lib/quiz";
import { strength, STRONG_BOX } from "@/lib/strength";

type Mode = "auto" | Direction;
const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "auto", label: "Auto", hint: "English while a word is new, Russian once it's strong. Recommended." },
  { id: "en", label: "Type English", hint: "See the Russian, type what it means. Trains understanding." },
  { id: "ru", label: "Type Russian", hint: "See the English, type the Russian. Harder, and it trains using the word." },
];
const COUNTS = [10, 20, 0] as const;

/** Due and new words first, then the rest; shuffled within each group. */
function pickWords<T extends { id: string }>(p: Progress, words: T[], count: number): T[] {
  const today = dateKey();
  const due = words.filter((w) => !p.itemStats[w.id] || p.itemStats[w.id].due <= today);
  const rest = words.filter((w) => !due.includes(w));
  const ordered = [...shuffle(due), ...shuffle(rest)];
  return shuffle(count ? ordered.slice(0, count) : ordered);
}

export default function WordUnitPage() {
  const params = useParams<{ unit: string }>();
  const unit = getUnit(params.unit);
  const { progress, recordAnswer, markActive } = useProgress();
  const [mode, setMode] = useState<Mode>("auto");
  const [count, setCount] = useState<(typeof COUNTS)[number]>(10);
  const [questions, setQuestions] = useState<DrillQuestion[] | null>(null);
  const [score, setScore] = useState<{ correct: number; total: number } | null>(null);
  const [round, setRound] = useState(0);
  const [showList, setShowList] = useState(false);

  if (!unit) {
    return (
      <AppShell>
        <h1 className="display page-title">That word list doesn’t exist.</h1>
        <Link href="/words" className="btn btn-dark" style={{ alignSelf: "flex-start" }}>
          All vocabulary
        </Link>
      </AppShell>
    );
  }

  const i = VOCAB_UNITS.indexOf(unit);
  const next = VOCAB_UNITS[i + 1];
  const counts = progress
    ? unit.words.reduce((c, w) => ({ ...c, [strength(progress, w.id)]: c[strength(progress, w.id)] + 1 }), { new: 0, learning: 0, strong: 0 })
    : { new: unit.words.length, learning: 0, strong: 0 };

  function start() {
    const p = load();
    const words = pickWords(p, unit!.words, count);
    setQuestions(
      words.map((w) => ({
        itemId: w.id,
        ru: w.ru,
        tr: w.tr,
        en: w.en,
        dir: mode === "auto" ? ((p.itemStats[w.id]?.box ?? 0) >= STRONG_BOX - 1 ? "ru" : "en") : mode,
      }))
    );
    setScore(null);
    setRound((r) => r + 1);
  }

  return (
    <AppShell reviewCount={progress ? dueItemIds(progress).length : 0}>
      <header style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 820 }} className="rise">
        <Link href="/words" className="mono muted" style={{ fontSize: 13, textDecoration: "none", alignSelf: "flex-start" }}>
          ← VOCABULARY
        </Link>
        <span className="eyebrow">
          {unit.level} · Week {unit.week} · {unit.words.length} words
        </span>
        <h1 className="display page-title">{unit.title}</h1>
        <p style={{ margin: 0, fontSize: 17 }} className="muted">
          {unit.description}
        </p>
        {!unit.inLessons && (
          <p style={{ margin: 0, fontSize: 14 }} className="muted">
            These words come before the lessons reach week {unit.week}. You can learn them now: pronunciation guides arrive with
            the lessons, and your progress carries over.
          </p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <span className="chip">{counts.strong} strong</span>
          <span className="chip">{counts.learning} learning</span>
          <span className="chip">{counts.new} new</span>
        </div>
      </header>

      <div className="topic-body">
        {!questions && (
          <section className="card topic-section rise-2">
            <span className="small-mono" style={{ color: "var(--red-text)" }}>
              Practice
            </span>
            <h2 className="display" style={{ margin: 0, fontSize: 24, letterSpacing: "-0.02em" }}>
              How do you want to practise?
            </h2>
            <div className="mode-list" role="radiogroup" aria-label="Mode">
              {MODES.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className="mode" onClick={() => setMode(m.id)}>
                  <span style={{ fontWeight: 700 }}>{m.label}</span>
                  <span className="muted" style={{ fontSize: 14 }}>
                    {m.hint}
                  </span>
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <div role="group" aria-label="How many words" className="segmented">
                {COUNTS.map((c) => (
                  <button key={c} type="button" aria-pressed={count === c} onClick={() => setCount(c)}>
                    {c ? `${c} words` : `All ${unit.words.length}`}
                  </button>
                ))}
              </div>
              <button type="button" className="btn btn-red" onClick={start}>
                Start <Icon name="arrow" />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: 14 }} className="muted">
              Words that are due or new come first.
            </p>
          </section>
        )}

        {questions && !score && (
          <section className="card topic-section">
            <WordDrill
              key={round}
              questions={questions}
              onAnswer={recordAnswer}
              onDone={(correct, total) => {
                markActive();
                setScore({ correct, total });
              }}
            />
          </section>
        )}

        {score && (
          <section className="card topic-section">
            <div className="quiz">
              <div className="quiz-prompt night step-enter">
                <span className="mono" style={{ color: "var(--night-muted)", fontSize: 13, letterSpacing: "0.14em" }}>
                  ROUND DONE
                </span>
                <span className="big">
                  {score.correct}/{score.total}
                </span>
                <span style={{ color: "var(--night-text)", maxWidth: 440 }}>
                  First-try answers. Every word you practised is now scheduled in Review.
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" }}>
                <button type="button" className="btn btn-ghost" onClick={() => setQuestions(null)}>
                  Change mode
                </button>
                <button type="button" className="btn btn-ghost" onClick={start}>
                  Another round
                </button>
                {next && (
                  <Link href={`/words/${next.id}`} className="btn btn-dark" onClick={() => setQuestions(null)}>
                    Week {next.week} <Icon name="arrow" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="card topic-section">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <h2 className="display" style={{ margin: 0, fontSize: 24, letterSpacing: "-0.02em" }}>
              All the words
            </h2>
            <button type="button" className="btn btn-ghost" onClick={() => setShowList((s) => !s)} aria-expanded={showList}>
              {showList ? "Hide the list" : "Show the list"}
            </button>
          </div>
          {showList && (
            <ul className="word-list">
              {unit.words.map((w) => {
                const st = progress ? strength(progress, w.id) : "new";
                return (
                  <li key={w.id}>
                    <span className={`dot-${st}`} aria-label={st} title={st} />
                    <span style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: 18, fontWeight: 600 }}>
                        <Ru text={w.ru} />
                      </span>
                      <span className="muted" style={{ fontSize: 13 }}>
                        {w.tr && <span className="mono">{w.tr} · </span>}
                        {w.en}
                      </span>
                    </span>
                    <SpeakButton text={w.ru} light label="Play" />
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </AppShell>
  );
}
