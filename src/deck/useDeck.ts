import { useCallback, useEffect, useRef, useState } from "react";
import type { SlideDef } from "./types";

export type Pos = { index: number; step: number };
type Msg = { kind: "pos"; pos: Pos; from: string } | { kind: "hello"; from: string };

const CHANNEL = "devfest-yola-2026-deck";
const me = Math.random().toString(36).slice(2);

function readHash(total: number): Pos {
  const n = parseInt(window.location.hash.replace(/[^0-9]/g, ""), 10);
  const index = Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0;
  return { index, step: 0 };
}

/**
 * Deck state: which slide and which build step. Kept in the URL hash (so a refresh
 * stays on the same slide) and shared with the presenter window over a BroadcastChannel.
 */
export function useDeck(slides: SlideDef[]) {
  const total = slides.length;
  const [pos, setPosState] = useState<Pos>(() => readHash(total));
  const [direction, setDirection] = useState<1 | -1>(1);
  const channel = useRef<BroadcastChannel | null>(null);
  const posRef = useRef(pos);
  posRef.current = pos;

  const apply = useCallback(
    (next: Pos, broadcast: boolean) => {
      const prev = posRef.current;
      if (next.index === prev.index && next.step === prev.step) return;
      setDirection(next.index > prev.index || (next.index === prev.index && next.step > prev.step) ? 1 : -1);
      setPosState(next);
      const hash = `#${next.index + 1}`;
      if (window.location.hash !== hash) history.replaceState(null, "", hash);
      if (broadcast) channel.current?.postMessage({ kind: "pos", pos: next, from: me } satisfies Msg);
    },
    [],
  );

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    let ch: BroadcastChannel;
    try {
      ch = new BroadcastChannel(CHANNEL);
    } catch {
      return;
    }
    channel.current = ch;
    ch.onmessage = (e: MessageEvent<Msg>) => {
      const msg = e.data;
      if (!msg || msg.from === me) return;
      if (msg.kind === "pos") apply(msg.pos, false);
      if (msg.kind === "hello") ch.postMessage({ kind: "pos", pos: posRef.current, from: me } satisfies Msg);
    };
    ch.postMessage({ kind: "hello", from: me } satisfies Msg);
    return () => ch.close();
  }, [apply]);

  const go = useCallback((next: Pos) => apply(next, true), [apply]);

  const next = useCallback(() => {
    const { index, step } = posRef.current;
    if (step < slides[index].steps - 1) go({ index, step: step + 1 });
    else if (index < total - 1) go({ index: index + 1, step: 0 });
  }, [go, slides, total]);

  const prev = useCallback(() => {
    const { index, step } = posRef.current;
    if (step > 0) go({ index, step: step - 1 });
    else if (index > 0) go({ index: index - 1, step: slides[index - 1].steps - 1 });
  }, [go, slides]);

  const goTo = useCallback(
    (index: number, step = 0) => go({ index: Math.min(Math.max(index, 0), total - 1), step }),
    [go, total],
  );

  useEffect(() => {
    const onHash = () => {
      const h = readHash(total);
      if (h.index !== posRef.current.index) apply(h, true);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [apply, total]);

  return { pos, direction, next, prev, goTo, total };
}

/** Arrow keys, clickers (PageUp/PageDown), space, Home/End, F for fullscreen. */
export function useKeyboard(handlers: {
  next: () => void;
  prev: () => void;
  first: () => void;
  last: () => void;
  extra?: (e: KeyboardEvent) => boolean;
}) {
  const h = useRef(handlers);
  h.current = handlers;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (h.current.extra?.(e)) return;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          h.current.next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          e.preventDefault();
          h.current.prev();
          break;
        case "Home":
          h.current.first();
          break;
        case "End":
          h.current.last();
          break;
        case "f":
        case "F":
          if (document.fullscreenElement) document.exitFullscreen();
          else document.documentElement.requestFullscreen?.().catch(() => {});
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

/** Left/right swipe on phones, for people following the deck from the QR code. */
export function useSwipe(next: () => void, prev: () => void) {
  useEffect(() => {
    let x0: number | null = null;
    let y0 = 0;
    const start = (e: TouchEvent) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    };
    const end = (e: TouchEvent) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
      x0 = null;
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end);
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
    };
  }, [next, prev]);
}
