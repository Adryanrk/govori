"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { GrammarCardView } from "@/components/GrammarCardView";
import { Quiz } from "@/components/Quiz";
import { Icon, Ru } from "@/components/ui";
import { getDay } from "@/content/days";
import { TOPICS, getTopic } from "@/content/grammar";
import { dueItemIds, PASS_MARK, useProgress } from "@/lib/progress";
import { buildCustom, type Question } from "@/lib/quiz";

/** One grammar topic: the full explanation, then its own practice. */
export default function GrammarTopicPage() {
  const params = useParams<{ slug: string }>();
  const topic = getTopic(params.slug);
  const { progress, saveGrammar } = useProgress();
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [score, setScore] = useState<{ correct: number; total: number } | null>(null);
  const [round, setRound] = useState(0);

  if (!topic) {
    return (
      <AppShell>
        <h1 className="display page-title">That topic doesn’t exist.</h1>
        <Link href="/grammar" className="btn btn-dark" style={{ alignSelf: "flex-start" }}>
          All grammar
        </Link>
      </AppShell>
    );
  }

  const i = TOPICS.indexOf(topic);
  const prev = TOPICS[i - 1];
  const next = TOPICS[i + 1];
  const last = progress?.grammar[topic.slug];
  const count = Math.min(topic.practiceCount, topic.practice.length);

  function start() {
    setQuestions(buildCustom(topic!.practice, count));
    setScore(null);
    setRound((r) => r + 1);
    setTimeout(() => document.getElementById("practice")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  return (
    <AppShell reviewCount={progress ? dueItemIds(progress).length : 0}>
      <header style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 820 }} className="rise">
        <Link href="/grammar" className="mono muted" style={{ fontSize: 13, textDecoration: "none", alignSelf: "flex-start" }}>
          ← GRAMMAR
        </Link>
        <span className="eyebrow">
          {topic.level} · {topic.category}
        </span>
        <h1 className="display page-title">
          <Ru text={topic.title} />
        </h1>
        <p style={{ margin: 0, fontSize: 17 }} className="muted">
          <Ru text={topic.summary} />
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 4 }}>
          <span className="small-mono muted">In the lessons</span>
          {topic.days.map((d) => (
            <Link key={d} href={`/day/${d}`} className="chip" style={{ textDecoration: "none" }}>
              Day {d}
              {getDay(d) ? ` · ${getDay(d)!.title}` : ""}
            </Link>
          ))}
          <button type="button" className="chip chip-btn" onClick={start}>
            Jump to practice ↓
          </button>
        </div>
      </header>

      <div className="topic-body">
        {topic.sections.map((s, n) => (
          <section key={s.heading} className="card topic-section rise-2">
            <span className="small-mono" style={{ color: "var(--blue)" }}>
              {String(n + 1).padStart(2, "0")}
            </span>
            <h2 className="display" style={{ margin: 0, fontSize: 24, letterSpacing: "-0.02em" }}>
              <Ru text={s.heading} />
            </h2>
            <GrammarCardView card={s.card} />
          </section>
        ))}

        <section id="practice" className="card topic-section" style={{ scrollMarginTop: 24 }}>
          <span className="small-mono" style={{ color: "var(--red-text)" }}>
            Practice
          </span>
          <h2 className="display" style={{ margin: 0, fontSize: 24, letterSpacing: "-0.02em" }}>
            Try it yourself
          </h2>

          {!questions && (
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <p style={{ margin: 0, fontSize: 15 }} className="muted">
                {count} questions, new mix every time.
                {last
                  ? ` Last time: ${last.correct}/${last.total}${last.correct / last.total >= PASS_MARK ? " ✓" : ""}.`
                  : " Anything you miss comes back at the end."}
              </p>
              <button type="button" className="btn btn-red" onClick={start}>
                {last ? "Practise again" : "Start practice"} <Icon name="arrow" />
              </button>
            </div>
          )}

          {questions && !score && (
            <Quiz
              key={round}
              questions={questions}
              onDone={(correct, total) => {
                saveGrammar(topic.slug, correct, total);
                setScore({ correct, total });
              }}
            />
          )}

          {score && (
            <div className="quiz">
              <div className="quiz-prompt night step-enter">
                <span className="mono" style={{ color: "var(--night-muted)", fontSize: 13, letterSpacing: "0.14em" }}>
                  {score.correct / score.total >= PASS_MARK ? "NICELY DONE" : "KEEP GOING"}
                </span>
                <span className="big">
                  {score.correct}/{score.total}
                </span>
                <span style={{ color: "var(--night-text)", maxWidth: 440 }}>
                  {score.correct / score.total >= PASS_MARK
                    ? "Right on the first try. This one is sitting well."
                    : "Read the tables above once more, then try another round. Mistakes here are how it sticks."}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" }}>
                <button type="button" className="btn btn-ghost" onClick={start}>
                  Another round
                </button>
                {next && (
                  <Link href={`/grammar/${next.slug}`} className="btn btn-dark">
                    Next topic <Icon name="arrow" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>

        <nav className="topic-nav" aria-label="Other topics">
          {prev ? (
            <Link href={`/grammar/${prev.slug}`} className="topic-step">
              <span className="small-mono muted">← Previous</span>
              <Ru text={prev.title} />
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/grammar/${next.slug}`} className="topic-step" style={{ textAlign: "right" }}>
              <span className="small-mono muted">Next →</span>
              <Ru text={next.title} />
            </Link>
          )}
        </nav>
      </div>
    </AppShell>
  );
}
