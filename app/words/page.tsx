"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Ru } from "@/components/ui";
import type { Level } from "@/content/grammar";
import { A1_BLOCKS, A1_WORD_COUNT, VOCAB_LEVELS, VOCAB_UNITS } from "@/content/vocab";
import { dueItemIds, useProgress } from "@/lib/progress";
import { strength } from "@/lib/strength";

export default function WordsPage() {
  const { progress } = useProgress();
  const [level, setLevel] = useState<Level>("A1");
  const info = VOCAB_LEVELS.find((l) => l.level === level)!;
  const units = VOCAB_UNITS.filter((u) => u.level === level);
  const strong = progress ? units.reduce((n, u) => n + u.words.filter((w) => strength(progress, w.id) === "strong").length, 0) : 0;

  return (
    <AppShell reviewCount={progress ? dueItemIds(progress).length : 0}>
      <header style={{ display: "flex", flexDirection: "column", gap: 10 }} className="rise">
        <span className="eyebrow">
          <Ru text="Слова́" /> · A1 to C2
        </span>
        <h1 className="display page-title">Vocabulary</h1>
        <p style={{ margin: 0, fontSize: 17, maxWidth: 660 }} className="muted">
          Every word of a level, week by week. You type the answer yourself: first the English, and once a word is strong, the
          Russian. Everything you practise here comes back in Review right before you would forget it.
        </p>
      </header>

      <div className="level-tabs rise-2" role="tablist" aria-label="Level">
        {VOCAB_LEVELS.map((l) => (
          <button key={l.level} type="button" role="tab" aria-selected={l.level === level} onClick={() => setLevel(l.level)}>
            <span className="lv">{l.level}</span>
            <span className="tf">≈ {l.words.toLocaleString("en-GB")} words</span>
          </button>
        ))}
      </div>

      <section className="card level-card rise-2">
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: "1 1 360px" }}>
          <span className="small-mono muted">
            {info.level} · TORFL <span lang="ru">{info.torfl}</span> · official minimum ≈ {info.words.toLocaleString("en-GB")} words
          </span>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>{info.description}</p>
        </div>
        {units.length > 0 && (
          <div className="level-meter">
            <span className="mono" style={{ fontSize: 14, color: "var(--blue)" }}>
              {strong}/{A1_WORD_COUNT} strong
            </span>
            <span className="meter" aria-hidden="true">
              <span style={{ width: `${(strong / A1_WORD_COUNT) * 100}%` }} />
            </span>
          </div>
        )}
      </section>

      {units.length === 0 && info.plan && (
        <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Coming as the course reaches {info.level}</h2>
          <div className="topic-grid">
            {info.plan.map((t) => (
              <div key={t} className="topic-card coming">
                <span className="small-mono muted">Soon</span>
                <span className="t-title">{t}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {level === "A1" &&
        A1_BLOCKS.map((b) => (
          <section key={b.title} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                Weeks {b.weeks[0]}–{b.weeks[1]} · {b.title}
              </h2>
              <span style={{ fontSize: 14 }} className="muted">
                {b.description}
              </span>
            </div>
            <div className="topic-grid">
              {units
                .filter((u) => u.week >= b.weeks[0] && u.week <= b.weeks[1])
                .map((u) => {
                  const s = progress ? u.words.filter((w) => strength(progress, w.id) === "strong").length : 0;
                  const seen = progress ? u.words.filter((w) => strength(progress, w.id) !== "new").length : 0;
                  return (
                    <Link key={u.id} href={`/words/${u.id}`} className="topic-card">
                      <span className="small-mono" style={{ color: u.inLessons ? "var(--blue)" : "var(--muted)" }}>
                        Week {u.week} · {u.words.length} words{u.inLessons ? "" : " · preview"}
                      </span>
                      <span className="t-title">{u.title}</span>
                      <span className="t-sum">{u.description}</span>
                      <span className="t-status" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <span className="meter" aria-hidden="true">
                          <span style={{ width: `${(s / Math.max(1, u.words.length)) * 100}%` }} />
                          <span className="seen" style={{ width: `${((seen - s) / Math.max(1, u.words.length)) * 100}%` }} />
                        </span>
                        {seen === 0 ? "Not practised yet" : `${s} strong · ${seen - s} learning`}
                      </span>
                    </Link>
                  );
                })}
            </div>
          </section>
        ))}
    </AppShell>
  );
}
