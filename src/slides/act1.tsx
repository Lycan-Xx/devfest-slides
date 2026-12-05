import { AnimatePresence, motion } from "motion/react";
import { C, Frame, Media, PosterBand, Reveal, spring } from "../components/ui";
import { config } from "../config";
import type { SlideProps } from "../deck/types";

export function TitleSlide(_: SlideProps) {
  return (
    <div className="title-slide">
      <PosterBand />
      <div className="title-wrap">
        <Reveal delay={0.2}>
          <div className="eyebrow">
            <span className="pill">DevFest Yola 2026</span> Google Developer Group · Yola
          </div>
        </Reveal>
        <Reveal delay={0.35}>
          <h1 className="title-main">The most important tool in the AI&nbsp;era isn't&nbsp;AI.</h1>
        </Reveal>
        <div className="title-punch">
          <Reveal delay={0.9}>
            <span>It's </span>
            <span className="git-word">Git.</span>
          </Reveal>
          <svg className="title-graph" viewBox="0 0 900 120" width={900} height={120} aria-hidden>
            <motion.path
              d="M20 60 H560 M560 60 C620 60 640 20 700 20 H860"
              fill="none"
              stroke={C.ink}
              strokeWidth={6}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 1.2, ease: "easeInOut" }}
            />
            {[
              [20, 60, C.blue],
              [200, 60, C.green],
              [380, 60, C.yellow],
              [560, 60, C.red],
              [700, 20, C.pink],
              [860, 20, C.blue],
            ].map(([x, y, col], i) => (
              <motion.circle
                key={i}
                cx={x as number}
                cy={y as number}
                r={18}
                fill={col as string}
                stroke={C.ink}
                strokeWidth={5}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...spring, delay: 1.3 + i * 0.18 }}
              />
            ))}
          </svg>
        </div>
        <Reveal delay={1.6} className="speaker-row">
          <div className="speaker-name">{config.speaker}</div>
          <div className="speaker-role">{config.role} · Yola</div>
        </Reveal>
      </div>
    </div>
  );
}

export function LastYearSlide(_: SlideProps) {
  return (
    <Frame kicker="One year ago">
      <div className="lastyear">
        <div className="lastyear-text">
          <Reveal>
            <div className="tag tag-blue">DevFest Yola 2025</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h-lg">
              I built <span className="nowrap">GDG Post</span> live, <em>in under 30&nbsp;minutes.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="lead">A mini social app for events: everyone shares their photos from the day. Last year's photos are still there.</p>
          </Reveal>
          <Reveal delay={0.9}>
            <p className="lead strong">This year: what happens <u>after</u> you build?</p>
          </Reveal>
        </div>
        <motion.div
          className="browser"
          initial={{ opacity: 0, rotate: 4, y: 60 }}
          animate={{ opacity: 1, rotate: -2, y: 0 }}
          transition={{ ...spring, delay: 0.2 }}
        >
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>GDG Post · DevFest Yola 2025</span>
          </div>
          <Media src={config.media.lastYear} alt="Screenshot of GDG Post" />
        </motion.div>
      </div>
    </Frame>
  );
}

const FILES = [
  "project.zip",
  "project_final.zip",
  "project_final_v2.zip",
  "project_final_v2_REAL_final.zip",
  "project_final_v2_REAL_final_USE_THIS_ONE.zip",
];
const AI_FILES = [
  "project_ai_fix.zip",
  "project_ai_fix_2.zip",
  "project_ai_fix_2_WORKING.zip",
  "project_before_ai_broke_it.zip",
  "project_ai_fix_FINAL_trust_me.zip",
  "project_ai_redesign_dont_open.zip",
];

export function FolderSlide({ step }: SlideProps) {
  const shown = FILES.slice(0, step);
  const ai = step >= 6;
  return (
    <Frame kicker="Be honest">
      <div className="folder-slide">
        <div className="folder-q">
          <Reveal>
            <h2 className="h-lg">
              Raise your hand if your folder looks like&nbsp;this.
            </h2>
          </Reveal>
          <Reveal show={ai} className="folder-ai">
            <h2 className="h-lg">
              Now add <span className="hl-red">AI.</span>
            </h2>
            <p className="lead">It can change 20 files in 10 seconds.</p>
          </Reveal>
        </div>
        <div className="finder">
          <div className="finder-bar">
            <i />
            <i />
            <i />
            <span>📁 Downloads / my-project</span>
          </div>
          <div className="finder-list">
            <AnimatePresence>
              {shown.map((f, i) => (
                <motion.div
                  key={f}
                  layout
                  className={`file ${i === 4 ? "file-last" : ""}`}
                  initial={{ opacity: 0, x: -40 }}
                  animate={i === 4 && step === 5 ? { opacity: 1, x: [0, -10, 10, -8, 8, 0] } : { opacity: 1, x: 0 }}
                  transition={i === 4 && step === 5 ? { duration: 0.6, delay: 0.25 } : spring}
                >
                  <span className="zip">ZIP</span>
                  {f}
                </motion.div>
              ))}
              {ai &&
                AI_FILES.map((f, i) => (
                  <motion.div
                    key={f}
                    layout
                    className="file file-ai"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...spring, delay: 0.12 * i }}
                  >
                    <span className="zip">ZIP</span>
                    {f}
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Frame>
  );
}
