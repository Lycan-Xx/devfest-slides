import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Stage } from "./Stage";
import type { SlideDef } from "./types";
import { useDeck, useKeyboard, useSwipe } from "./useDeck";

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 120, filter: "blur(6px)" }),
  center: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: (dir: number) => ({ opacity: 0, x: dir * -120, filter: "blur(6px)" }),
};

export function Deck({ slides }: { slides: SlideDef[] }) {
  const { pos, direction, next, prev, goTo, total } = useDeck(slides);
  const [black, setBlack] = useState(false);
  const [hint, setHint] = useState(true);
  const slide = slides[pos.index];
  const View = slide.render;

  useKeyboard({
    next,
    prev,
    first: () => goTo(0),
    last: () => goTo(total - 1),
    extra: (e) => {
      if (e.key === "p" || e.key === "P") {
        const url = `${location.pathname}?presenter${location.hash}`;
        window.open(url, "devfest-presenter", "width=1400,height=860");
        return true;
      }
      if (e.key === "b" || e.key === "B" || e.key === ".") {
        setBlack((b) => !b);
        return true;
      }
      return false;
    },
  });
  useSwipe(next, prev);

  useEffect(() => {
    const t = setTimeout(() => setHint(false), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="deck">
      <Stage>
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.section
            key={slide.id}
            className="slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 120, damping: 22, mass: 0.9 }}
          >
            <View step={pos.step} />
          </motion.section>
        </AnimatePresence>
        <div className="progress" aria-hidden>
          <motion.div
            className="progress-fill"
            animate={{ width: `${((pos.index + 1) / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
          />
        </div>
      </Stage>
      <AnimatePresence>
        {black && (
          <motion.div
            className="blackout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBlack(false)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {hint && (
          <motion.div className="hint" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <kbd>→</kbd> next &nbsp; <kbd>F</kbd> fullscreen &nbsp; <kbd>P</kbd> presenter view &nbsp; <kbd>B</kbd> black screen
          </motion.div>
        )}
      </AnimatePresence>
      <nav className="touch-nav" aria-label="Slide navigation">
        <button onClick={prev} aria-label="Previous">‹</button>
        <span>
          {pos.index + 1} / {total}
        </span>
        <button onClick={next} aria-label="Next">›</button>
      </nav>
    </div>
  );
}
