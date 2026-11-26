"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { checkEnglish } from "@/lib/answer";
import { normalizeRu } from "@/lib/quiz";
import { speak } from "@/lib/speak";
import { POSITION, ROWS } from "./TypeQuiz";
import { Icon, Ru } from "./ui";

export type Direction = "en" | "ru";
export type DrillQuestion = { itemId: string; ru: string; tr: string; en: string; dir: Direction };

type Result = "right" | "typo" | "wrong" | "revealed";

/**
 * Type the meaning. "en": see the Russian, type the English. "ru": see the
 * English, type the Russian (on-screen keyboard; physical keys map by position).
 * Tap the card if you don't know it: that shows the answer and counts as a miss.
 * Misses come back at the end; only the first try counts toward review.
 */
export function WordDrill({
  questions,
  onAnswer,
  onDone,
}: {
  questions: DrillQuestion[];
  onAnswer?: (itemId: string, correct: boolean) => void;
  onDone: (correct: number, total: number) => void;
}) {
  const [queue, setQueue] = useState(questions);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [firstTry, setFirstTry] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);

  const q = queue[index];
  const firstPass = index < questions.length;

  useEffect(() => {
    if (!result) input.current?.focus({ preventScroll: true });
    else nextBtn.current?.focus({ preventScroll: true });
  }, [index, result]);

  // English → Russian: play the word once it's been answered, so the sound sticks to the spelling.
  // Russian → English: play it at the start, since the Russian is the prompt.
  useEffect(() => {
    if (q?.dir === "en") {
      const t = setTimeout(() => speak(q.ru), 250);
      return () => clearTimeout(t);
    }
  }, [q, index]);

  if (!q) return null;

  function settle(r: Result) {
    if (!q || result) return;
    setResult(r);
    if (q.dir === "ru" || r === "revealed") speak(q.ru);
    const ok = r === "right" || r === "typo";
    if (firstPass) {
      // A wrong English answer is reported on "Next", so "count it as right" can still change it.
      if (!(r === "wrong" && q.dir === "en")) onAnswer?.(q.itemId, ok);
      if (ok) setFirstTry((n) => n + 1);
    }
    if (!ok) setQueue((qs) => [...qs, q]);
  }

  function check() {
    if (!q || result || !value.trim()) return;
    if (q.dir === "en") settle(checkEnglish(value, q.en));
    else settle(normalizeRu(value) === normalizeRu(q.ru) ? "right" : "wrong");
  }

  /** "My answer was right": for a synonym the checker didn't know. */
  function override() {
    if (!q || (result !== "wrong")) return;
    setResult("right");
    if (firstPass) {
      onAnswer?.(q.itemId, true);
      setFirstTry((n) => n + 1);
    }
    setQueue((qs) => qs.slice(0, -1));
  }

  function next() {
    if (firstPass && result === "wrong" && q?.dir === "en") onAnswer?.(q.itemId, false);
    if (index + 1 >= queue.length) {
      onDone(firstTry, questions.length);
      return;
    }
    setIndex((i) => i + 1);
    setValue("");
    setResult(null);
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      if (result) next();
      else check();
      return;
    }
    if (q.dir !== "ru" || result || e.ctrlKey || e.metaKey || e.altKey) return;
    // Russian answers: any keyboard layout types the letter in the same spot.
    if (/^[а-яё]$/i.test(e.key)) return;
    const ru = POSITION[e.code];
    if (ru) {
      e.preventDefault();
      setValue((v) => (v + (e.shiftKey ? ru.toUpperCase() : ru)).slice(0, 40));
    }
  }

  const ok = result === "right" || result === "typo";

  return (
    <div className="quiz">
      <div className="mono muted" style={{ fontSize: 13, textAlign: "center" }}>
        {firstPass
          ? `Word ${index + 1} of ${questions.length}${queue.length > questions.length ? ` · ${queue.length - questions.length} to retry` : ""}`
          : `Retry ${index - questions.length + 1} of ${queue.length - questions.length}`}
      </div>

      <button
        key={index}
        type="button"
        className="quiz-prompt night step-enter fit-box drill-card"
        onClick={() => (result ? speak(q.ru) : settle("revealed"))}
        aria-label={result ? "Play again" : "I don't know: show the answer"}
      >
        <span className="mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: "var(--night-muted)" }}>
          {q.dir === "en" ? "TYPE THE ENGLISH" : "TYPE IN RUSSIAN"}
        </span>
        {q.dir === "en" ? (
          <Ru text={q.ru} className="big" fit={/\s/.test(q.ru.trim()) ? 52 : 88} />
        ) : (
          <span className="display" style={{ fontSize: "clamp(26px, 4.5vw, 40px)", lineHeight: 1.2 }}>
            {q.en}
          </span>
        )}
        {result ? (
          <span className="drill-answer">
            {q.dir === "en" ? q.en : <Ru text={q.ru} />}
            {q.tr && <span className="mono"> · {q.tr}</span>}
          </span>
        ) : (
          <span style={{ color: "var(--night-muted)", fontSize: 14 }}>Don’t know it? Tap the card to see the answer.</span>
        )}
      </button>

      <input
        ref={input}
        className={`type-field drill-input${result ? ` ${ok ? "right" : "wrong"}` : ""}`}
        value={value}
        onChange={(e) => !result && setValue(e.target.value)}
        onKeyDown={onKey}
        readOnly={Boolean(result)}
        placeholder={q.dir === "en" ? "Type the meaning in English…" : "Type in Russian…"}
        inputMode={q.dir === "ru" ? "none" : "text"}
        lang={q.dir === "ru" ? "ru" : "en"}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label={q.dir === "en" ? "Your answer in English" : "Your answer in Russian"}
      />

      {result && (
        <div className={`feedback ${ok ? "good" : "bad"}`} role="status">
          <span style={{ color: ok ? "var(--blue)" : "var(--red-text)", marginTop: 2 }}>
            <Icon name={ok ? "check" : "review"} />
          </span>
          <span>
            <b>
              {result === "right"
                ? "Right. "
                : result === "typo"
                  ? "Right, with a small typo. "
                  : result === "revealed"
                    ? "Here it is. It comes back at the end. "
                    : "Not quite. It comes back at the end. "}
            </b>
            <Ru text={q.ru} />
            {q.tr ? ` · ${q.tr}` : ""} · {q.en}
          </span>
        </div>
      )}

      {q.dir === "ru" && !result && (
        <div className="kbd" role="group" aria-label="Russian keyboard">
          {ROWS.map((row) => (
            <div key={row} className="kbd-row">
              {[...row].map((ch) => (
                <button key={ch} type="button" className="kbd-key" onClick={() => setValue((v) => (v + ch).slice(0, 40))} lang="ru">
                  {ch}
                </button>
              ))}
            </div>
          ))}
          <div className="kbd-row">
            <button type="button" className="kbd-key wide" onClick={() => setValue((v) => v + " ")}>
              space
            </button>
            <button type="button" className="kbd-key wide" onClick={() => setValue((v) => v.slice(0, -1))} aria-label="Delete">
              ⌫
            </button>
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span className="muted" style={{ fontSize: 13, flex: "1 1 260px" }}>
          {result === "wrong" && q.dir === "en" ? (
            <button type="button" className="link-btn" onClick={override}>
              My answer means the same: count it as right
            </button>
          ) : q.dir === "ru" ? (
            "On a computer, just type: your keys write the Russian letter in the same spot. Stress marks aren't needed."
          ) : (
            "Little words like “to” and “the” don't matter, and small typos are fine."
          )}
        </span>
        {result ? (
          <button ref={nextBtn} type="button" className="btn btn-dark" style={{ marginLeft: "auto" }} onClick={next}>
            {index + 1 >= queue.length ? "Finish" : "Next"} <Icon name="arrow" />
          </button>
        ) : (
          <button type="button" className="btn btn-dark" style={{ marginLeft: "auto" }} onClick={check} disabled={!value.trim()}>
            Check <Icon name="check" />
          </button>
        )}
      </div>
    </div>
  );
}
