"use client";

import type { Example, GrammarCard } from "@/content/days";
import { soundNote } from "@/lib/sound";
import { SoundTip } from "./FlipCard";
import { SpeakButton } from "./SpeakButton";
import { Ru } from "./ui";

const HAS_RU = /[а-яё]/i;

/** Renders text, colouring any Russian stress marks it contains. */
function Mixed({ text }: { text: string }) {
  return HAS_RU.test(text) ? <Ru text={text} /> : <>{text}</>;
}

/** A grammar or pronunciation explainer: short paragraphs, an optional table and examples you can play. */
export function GrammarCardView({ card }: { card: GrammarCard }) {
  return (
    <div className="grammar">
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {card.body.map((p, i) => (
          <p key={i} style={{ margin: 0, fontSize: 17, lineHeight: 1.65 }}>
            <Mixed text={p} />
          </p>
        ))}
      </div>

      {card.table && (
        <div style={{ overflowX: "auto" }}>
          <table className="g-table">
            <thead>
              <tr>
                {card.table.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {card.table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>
                      <Mixed text={j === 0 && /^[a-z]/.test(c) ? c.charAt(0).toUpperCase() + c.slice(1) : c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {card.examples && <Examples list={card.examples} tips={card.soundTips} />}

      {card.groups?.map((g) => (
        <div key={g.title} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span className="small-mono" style={{ color: "var(--blue)" }}>
            {g.title}
          </span>
          <Examples list={g.examples} tips={card.soundTips} />
        </div>
      ))}

      {card.rule && (
        <div className="g-rule">
          <span className="small-mono" style={{ color: "var(--night-muted)" }}>
            Remember
          </span>
          <span style={{ fontSize: 17, fontWeight: 600 }}>
            <Mixed text={card.rule} />
          </span>
        </div>
      )}
    </div>
  );
}

function Examples({ list, tips }: { list: Example[]; tips?: boolean }) {
  return (
    <div className="g-examples">
      {list.map((ex, i) => (
        <div key={i} className="g-example">
          <span style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
            <span style={{ fontFamily: "var(--f-display)", fontSize: 22, fontWeight: 500 }}>
              <Ru text={ex.ru} />
            </span>
            <span className="muted" style={{ fontSize: 14 }}>
              <span className="mono">{ex.tr}</span> · {ex.en}
            </span>
            {tips && soundNote(ex.ru) && <SoundTip note={soundNote(ex.ru)!} light />}
          </span>
          <SpeakButton text={ex.ru.replace(/^—\s*/, "")} light label="Play" />
        </div>
      ))}
    </div>
  );
}
