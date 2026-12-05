import { MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { Stage } from "./Stage";
import type { SlideDef } from "./types";
import { useDeck, useKeyboard } from "./useDeck";

function fmt(s: number) {
  const m = Math.floor(Math.abs(s) / 60);
  const r = Math.floor(Math.abs(s) % 60);
  return `${s < 0 ? "-" : ""}${m}:${r.toString().padStart(2, "0")}`;
}

function upcomingView(slides: SlideDef[], pos: { index: number; step: number }) {
  const s = slides[pos.index];
  if (s.steps - 1 > pos.step) return { C: s.render };
  const n = slides[pos.index + 1];
  return n ? { C: n.render } : null;
}

/** Opened with P from the main deck. Shows notes, next slide and a timer. Stays in sync. */
export function Presenter({ slides }: { slides: SlideDef[] }) {
  const { pos, next, prev, goTo, total } = useDeck(slides);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  useKeyboard({ next, prev, first: () => goTo(0), last: () => goTo(total - 1) });

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (startedAt === null && (pos.index > 0 || pos.step > 0)) setStartedAt(Date.now());
  }, [pos, startedAt]);

  const slide = slides[pos.index];
  const View = slide.render;
  const NextView = upcomingView(slides, pos);
  const upcoming = slide.steps - 1 > pos.step ? { s: slide, step: pos.step + 1 } : slides[pos.index + 1] ? { s: slides[pos.index + 1], step: 0 } : null;
  const elapsed = startedAt ? (now - startedAt) / 1000 : 0;
  const planned = slides.slice(0, pos.index).reduce((a, s) => a + s.seconds, 0);
  const drift = elapsed - planned;
  const plannedTotal = slides.reduce((a, s) => a + s.seconds, 0);

  return (
    <MotionConfig transition={{ duration: 0 }}>
      <div className="presenter">
        <header className="p-top">
          <div className="p-time">{fmt(elapsed)}</div>
          <div className={`p-drift ${drift > 30 ? "late" : drift < -30 ? "early" : ""}`}>
            {startedAt ? (drift > 30 ? `${fmt(drift)} behind` : drift < -30 ? `${fmt(-drift)} ahead` : "on pace") : "timer starts on first click"}
          </div>
          <div className="p-count">
            Slide {pos.index + 1} / {total} · click {pos.step + 1} / {slide.steps} · {slide.act}
          </div>
          <button onClick={() => setStartedAt(Date.now())}>Reset timer</button>
          <div className="p-plan">Planned total {fmt(plannedTotal)}</div>
        </header>
        <div className="p-main">
          <div className="p-current">
            <Stage className="p-stage">
              <section className="slide"><View key={slide.id} step={pos.step} preview /></section>
            </Stage>
          </div>
          <aside className="p-side">
            <div className="p-next">
              <div className="p-label">Next</div>
              {upcoming ? (
                <Stage className="p-stage">
                  <section className="slide">{NextView && <NextView.C key={upcoming.s.id + "-next"} step={upcoming.step} preview />}</section>
                </Stage>
              ) : (
                <div className="p-end">End of deck</div>
              )}
            </div>
            <div className="p-notes">
              <div className="p-label">{slide.title}</div>
              <ul>
                {slide.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        <footer className="p-nav">
          <button onClick={prev}>‹ Back</button>
          <button onClick={next}>Next ›</button>
        </footer>
      </div>
    </MotionConfig>
  );
}
