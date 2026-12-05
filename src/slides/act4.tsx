import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { C, Frame, Reveal, spring } from "../components/ui";
import type { SlideProps } from "../deck/types";

const PHOTO_COLORS = ["#F7C6B0", "#BFD8F5", "#C9E8C9", "#F9DE9A", "#E9C2DD", "#C3E3E8"];

/** A drawn mock of GDG Post. "after" is what it looks like once the AI has "tidied up". */
function AppMock({ variant, label, tone }: { variant: "before" | "after"; label: string; tone: "neutral" | "bad" | "good" }) {
  const after = variant === "after";
  return (
    <div className={`appmock appmock-${tone}`}>
      <div className="appmock-tag">{label}</div>
      <div className="appmock-bar">
        <b>GDG Post</b>
        <span className="appmock-btn" style={{ background: after || tone === "good" ? (after ? C.green : C.blue) : C.blue }}>
          Upload
        </span>
      </div>
      <div className={`appmock-grid ${after ? "after" : ""}`}>
        {PHOTO_COLORS.slice(0, after ? 4 : 6).map((c, i) => (
          <div key={i} className="appmock-card">
            <div className="appmock-photo" style={{ background: c, height: after ? (i % 2 ? 150 : 110) : 90 }} />
            {!after && (
              <div className="appmock-meta">
                <span>Photo by guest {i + 1}</span>
                <span className="appmock-trash">🗑</span>
              </div>
            )}
          </div>
        ))}
      </div>
      {after && tone === "bad" && (
        <>
          <motion.div className="appmock-flag" style={{ left: 20, top: 120 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.8 }}>
            captions gone
          </motion.div>
          <motion.div className="appmock-flag" style={{ right: 20, top: 250 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 1.1 }}>
            delete button gone
          </motion.div>
        </>
      )}
    </div>
  );
}

function Counter({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= to) clearInterval(t);
    }, 70);
    return () => clearInterval(t);
  }, [to]);
  return <>{n}</>;
}

/**
 * Slide 12: what "AI broke it" really looks like today. Not a crash: a change bigger than you asked for.
 * Four clicks: the prompt, the reply, before/after, and the Git rescue.
 */
export function AiChangeSlide({ step }: SlideProps) {
  return (
    <Frame kicker="What AI breaking really looks like" dark>
      <div className="aichange">
        <Reveal>
          <h2 className="h-lg on-dark">
            AI rarely crashes your app. <span className="c-yellow">It changes more than you asked.</span>
          </h2>
        </Reveal>
        <div className="aichange-grid">
          <div className="aichange-left">
            <AnimatePresence mode="wait">
              {step < 3 ? (
                <motion.div key="chat" className="chat" exit={{ opacity: 0, x: -40 }}>
                  <motion.div className="bubble bubble-me" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.3 }}>
                    Make the upload button green.
                  </motion.div>
                  {step >= 1 && (
                    <motion.div className="bubble bubble-ai" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
                      <span className="sparkle">✦</span>
                      Done! I also tidied up the gallery layout, simplified the photo cards and removed some unused code.
                    </motion.div>
                  )}
                  {step >= 1 && (
                    <motion.div className="files-changed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                      <span className="files-n">
                        <Counter to={14} />
                      </span>{" "}
                      files changed
                      <small>You asked for one.</small>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div key="git" className="terminal rescue" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={spring}>
                  <div className="terminal-bar">
                    <i style={{ background: C.red }} />
                    <i style={{ background: C.yellow }} />
                    <i style={{ background: C.green }} />
                    <span>bash</span>
                  </div>
                  <div className="terminal-body">
                    <div>
                      <span className="c-green">$</span> git diff --stat
                    </div>
                    <div className="c-dim"> src/Upload.tsx | 2 +-</div>
                    <div className="c-dim"> src/Gallery.tsx | 64 ++++-----</div>
                    <div className="c-dim"> src/PhotoCard.tsx | 41 ----</div>
                    <div className="c-dim"> ...11 more files</div>
                    <div className="c-yellow"> 14 files changed</div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
                      <span className="c-green">$</span> git restore .
                    </motion.div>
                    <motion.div className="c-green" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                      ✓ back to your last save point
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="aichange-right">
            {step < 2 && <AppMock variant="before" label="Your app" tone="neutral" />}
            {step === 2 && (
              <motion.div className="before-after" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <AppMock variant="before" label="Before" tone="neutral" />
                <AppMock variant="after" label="After" tone="bad" />
              </motion.div>
            )}
            {step === 2 && (
              <motion.p className="aichange-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                It still runs. It just isn't your app anymore.
              </motion.p>
            )}
            {step >= 3 && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 1.6 }}>
                <AppMock variant="before" label="Restored ✓" tone="good" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </Frame>
  );
}
