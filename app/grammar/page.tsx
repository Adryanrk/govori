"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Ru } from "@/components/ui";
import { CATEGORIES, LEVELS, TOPICS, type Level } from "@/content/grammar";
import { currentDay, dueItemIds, PASS_MARK, useProgress, type Progress } from "@/lib/progress";

/** One line under each topic: how you have done, or where the lessons teach it. */
function statusOf(slug: string, days: number[], p: Progress | null): { text: string; tone: "good" | "bad" | "now" | "" } {
  const r = p?.grammar[slug];
  if (r) {
    const ok = r.total > 0 && r.correct / r.total >= PASS_MARK;
    return { text: `Practised · ${r.correct}/${r.total}${ok ? " ✓" : " · try again"}`, tone: ok ? "good" : "bad" };
  }
  if (!p) return { text: "", tone: "" };
  const here = currentDay(p);
  const first = Math.min(...days);
  if (days.some((d) => p.completedDays[d])) return { text: `Taught on day ${days.filter((d) => p.completedDays[d]).join(", ")}`, tone: "now" };
  return { text: first <= here ? `Taught on day ${first}` : `Comes up on day ${first}`, tone: "" };
}

export default function GrammarPage() {
  const { progress } = useProgress();
  const [level, setLevel] = useState<Level>("A1");
  const info = LEVELS.find((l) => l.level === level)!;
  const topics = TOPICS.filter((t) => t.level === level);
  const practised = topics.filter((t) => progress?.grammar[t.slug]).length;

  return (
    <AppShell reviewCount={progress ? dueItemIds(progress).length : 0}>
      <header style={{ display: "flex", flexDirection: "column", gap: 10 }} className="rise">
        <span className="eyebrow">
          <Ru text="Грамма́тика" /> · A1 to C2
        </span>
        <h1 className="display page-title">Grammar</h1>
        <p style={{ margin: 0, fontSize: 17, maxWidth: 660 }} className="muted">
          Every topic from the lessons, explained in full, with tables, examples and its own practice. Read a topic when a
          lesson moves fast, or come back whenever something doesn’t stick.
        </p>
      </header>

      <div className="level-tabs rise-2" role="tablist" aria-label="Level">
        {LEVELS.map((l) => (
          <button key={l.level} type="button" role="tab" aria-selected={l.level === level} onClick={() => setLevel(l.level)}>
            <span className="lv">{l.level}</span>
            <span className="tf" lang="ru">
              {l.torfl}
            </span>
          </button>
        ))}
      </div>

      <section className="card level-card rise-2">
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: "1 1 360px" }}>
          <span className="small-mono muted">
            {info.level} · {info.name} · TORFL <span lang="ru">{info.torfl}</span>
          </span>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>{info.description}</p>
        </div>
        {topics.length > 0 && (
          <span className="mono" style={{ fontSize: 14, color: "var(--blue)", flex: "0 0 auto" }}>
            {practised}/{topics.length} practised
          </span>
        )}
      </section>

      {topics.length === 0 && info.plan && (
        <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Coming as the course reaches {info.level}</h2>
          <div className="topic-grid">
            {info.plan.map((t) => (
              <div key={t} className="topic-card coming">
                <span className="small-mono muted">Soon</span>
                <Ru text={t} className="t-title" />
              </div>
            ))}
          </div>
        </section>
      )}

      {CATEGORIES.map((cat) => {
        const list = topics.filter((t) => t.category === cat);
        if (!list.length) return null;
        return (
          <section key={cat} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{cat}</h2>
            <div className="topic-grid">
              {list.map((t) => {
                const st = statusOf(t.slug, t.days, progress);
                return (
                  <Link key={t.slug} href={`/grammar/${t.slug}`} className="topic-card">
                    <span className="t-tag" lang="ru" aria-hidden="true">
                      <Ru text={t.tag} />
                    </span>
                    <Ru text={t.title} className="t-title" />
                    <Ru text={t.summary} className="t-sum" />
                    {st.text && <span className={`t-status ${st.tone}`}>{st.text}</span>}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </AppShell>
  );
}
