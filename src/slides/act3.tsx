import { AnimatePresence, motion } from "motion/react";
import { C, Frame, Media, Reveal, spring, Terminal } from "../components/ui";
import { config } from "../config";
import type { SlideProps } from "../deck/types";

const EVENTS = [
  { date: "April 2005", text: "Linux developers lose free use of BitKeeper, the tool that tracked their changes.", color: C.red },
  { date: "About 10 days", text: "Linus writes his own version control tool.", color: C.yellow },
  { date: "7 April 2005", text: "Git's first commit. Saved with Git itself.", color: C.green },
];

export function OriginSlide({ step }: SlideProps) {
  return (
    <Frame kicker="Where Git came from">
      <div className="origin">
        <motion.figure className="linus" initial={{ opacity: 0, rotate: -4, y: 30 }} animate={{ opacity: 1, rotate: -2, y: 0 }} transition={spring}>
          <Media src={config.media.linus} alt="Photo of Linus Torvalds" className="portrait" caption="Add a photo you can use, e.g. from Wikimedia Commons" />
          <figcaption>
            <strong>Linus Torvalds</strong>
            <span>Created Linux (1991) and Git (2005)</span>
            {config.media.linusCredit && <small className="credit">Photo: {config.media.linusCredit}</small>}
          </figcaption>
        </motion.figure>
        <div className="origin-right">
          <Reveal>
            <h2 className="h-lg">Thousands of people. One project.</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="lead">
              The <strong>Linux kernel</strong>, the core of Linux that's inside every Android phone, is changed by thousands of developers at the same time.
            </p>
          </Reveal>
          <div className="timeline">
            <svg className="timeline-line" viewBox="0 0 1200 40" width="100%" height={40} preserveAspectRatio="none">
              <motion.line
                x1={20}
                y1={20}
                x2={1180}
                y2={20}
                stroke={C.ink}
                strokeWidth={6}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: (step + 1) / 3 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </svg>
            <div className="timeline-items">
              {EVENTS.map((e, i) => (
                <Reveal key={e.date} show={step >= i} className="t-item">
                  <div className="t-dot" style={{ background: e.color }} />
                  <div className="t-date">{e.date}</div>
                  <div className="t-text">{e.text}</div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal show={step >= 2} delay={0.4}>
            <Terminal title="Git's very first commit, in Linus's words" className="first-commit">
              <span className="c-yellow">e83c516</span> Initial revision of "git", the information manager from hell
            </Terminal>
          </Reveal>
        </div>
      </div>
    </Frame>
  );
}

const STUDENTS = [
  { name: "Amina", part: "Introduction", color: C.blue },
  { name: "Bello", part: "Methods", color: C.green },
  { name: "Chidi", part: "Results", color: C.red, clash: true },
  { name: "Dauda", part: "Results", color: C.red, clash: true },
  { name: "Esther", part: "Conclusion", color: C.pink },
];

export function GroupSlide({ step }: SlideProps) {
  return (
    <Frame kicker="The problem Git solves">
      <div className="group">
        <Reveal>
          <h2 className="h-lg">Five students. One group assignment.</h2>
        </Reveal>
        <div className="group-copies">
          {STUDENTS.map((s, i) => (
            <motion.div
              key={s.name}
              className={`copy ${step >= 1 && s.clash ? "copy-clash" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.2 + i * 0.12 }}
            >
              <div className="copy-doc" style={{ borderTopColor: s.color }}>
                <div className="copy-file">assignment.docx</div>
                <div className="copy-part">edits: {s.part}</div>
              </div>
              <div className="copy-name">{s.name}'s laptop</div>
            </motion.div>
          ))}
        </div>
        <div className="group-bottom">
          <Reveal show={step >= 1} className="group-q">
            <p className="lead strong">Submission day. Who combines the five copies?</p>
            <p className="lead">Chidi and Dauda both rewrote the Results. Whose version wins?</p>
          </Reveal>
          <Reveal show={step >= 2} className="group-a">
            <span className="answer-git">Git</span> merges everyone's work line by line, and only stops to ask you when two people changed the same line.
          </Reveal>
        </div>
      </div>
    </Frame>
  );
}

const README = [
  { text: '"git" can mean anything, depending on your mood.', cls: "" },
  { text: 'A mispronunciation of "get".', cls: "c-yellow" },
  { text: "Global Information Tracker: when it works.", cls: "c-green" },
  { text: "When it breaks: ", cls: "c-red", censored: true },
];

export function NameSlide({ step }: SlideProps) {
  return (
    <Frame kicker="Why “Git”?">
      <div className="name-slide">
        <div className="name-left">
          <Reveal>
            <h2 className="h-lg">Even the name is a joke.</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="lead">Linus joked that he names all his projects after himself. First Linux, now Git.</p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="dict">
              <div className="dict-word">
                git <span>/ɡɪt/ · British slang</span>
              </div>
              <div className="dict-def">a stubborn, annoying person</div>
            </div>
          </Reveal>
        </div>
        <Terminal title="cat README · from Git's own source code" className="readme">
          <div className="t-prompt">
            <span className="c-green">$</span> cat README
          </div>
          {README.map((l, i) => (
            <Reveal key={i} show={step >= i + 1} y={10}>
              <div className={`readme-line ${l.cls}`}>
                - {l.text}
                {l.censored && (
                  <motion.span
                    className="censor"
                    initial={{ width: 0 }}
                    animate={{ width: step >= i + 1 ? 360 : 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  />
                )}
              </div>
            </Reveal>
          ))}
        </Terminal>
        <Reveal show={step >= 5} className="hard-g">
          <span className="hard-g-main">Whatever you call it:</span>
          <span className="hard-g-sub">Git is the full history of your project. Every version, who changed it, and when.</span>
        </Reveal>
      </div>
    </Frame>
  );
}

const DAYS = [
  { day: "Mon", pages: 10, color: C.blue },
  { day: "Tue", pages: 11, color: C.green },
  { day: "Wed", pages: 12, color: C.yellow },
];

function Snapshots() {
  return (
    <svg viewBox="0 0 600 360" width={600} height={360} aria-hidden>
      <line x1={110} y1={270} x2={490} y2={270} stroke={C.ink} strokeWidth={6} />
      {DAYS.map((d, i) => {
        const x = 50 + i * 190;
        return (
          <motion.g key={d.day} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.3 + i * 0.35 }}>
            <path d={`M${x} 40 H${x + 95} L${x + 120} 65 V200 H${x} Z`} fill="#fff" stroke={C.ink} strokeWidth={5} />
            <path d={`M${x + 95} 40 V65 H${x + 120}`} fill="none" stroke={C.ink} strokeWidth={4} />
            {[85, 105, 125].map((y) => (
              <line key={y} x1={x + 18} y1={y} x2={x + 100} y2={y} stroke="#B9C4BD" strokeWidth={5} strokeLinecap="round" />
            ))}
            <text x={x + 60} y={180} textAnchor="middle" className="svg-label">
              {d.pages}p
            </text>
            <circle cx={x + 60} cy={270} r={22} fill={d.color} stroke={C.ink} strokeWidth={5} />
            <text x={x + 60} y={335} textAnchor="middle" className="svg-label">
              {d.day}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

function Cloud({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 560 360" width={560} height={360} aria-hidden>
      <path
        d="M140 300 C60 300 40 220 100 190 C90 120 170 90 220 120 C250 50 370 50 400 130 C470 110 530 170 500 230 C540 260 510 300 470 300 Z"
        fill="#fff"
        stroke={C.ink}
        strokeWidth={6}
      />
      <line x1={190} y1={220} x2={400} y2={220} stroke={C.ink} strokeWidth={6} opacity={on ? 1 : 0.15} />
      {[190, 295, 400].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={220}
          r={20}
          fill={DAYS[i].color}
          stroke={C.ink}
          strokeWidth={5}
          animate={{ scale: on ? 1 : 0 }}
          transition={{ ...spring, delay: on ? 0.9 + i * 0.12 : 0 }}
        />
      ))}
    </svg>
  );
}

export function GitVsGitHubSlide({ step }: SlideProps) {
  const pushed = step >= 2;
  return (
    <Frame kicker="Two different things">
      <div className="gvg">
        <div className="gvg-col">
          <div className="gvg-visual">
            <Snapshots />
            <AnimatePresence>
              {step >= 1 && (
                <motion.div className="save-dialog" initial={{ opacity: 0, scale: 0.8, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring}>
                  <div className="save-title">Ctrl+S · Save</div>
                  <div className="save-q">What did you change?</div>
                  <div className="save-input">Added page 12: results table</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="gvg-name" style={{ color: C.blue }}>
            Git
          </div>
          <div className="gvg-desc">Snapshots of your project, on your computer.</div>
          <div className="gvg-note">Like Ctrl+S, except it asks what you changed. Each snapshot is a commit.</div>
        </div>
        <div className="gvg-arrow">
          <svg viewBox="0 0 300 120" width={300} height={120} aria-hidden>
            <motion.path d="M10 60 H260" stroke={C.ink} strokeWidth={6} strokeDasharray="12 12" animate={{ opacity: pushed ? 1 : 0.15 }} />
            <motion.path d="M240 35 L285 60 L240 85" fill="none" stroke={C.ink} strokeWidth={6} animate={{ opacity: pushed ? 1 : 0.15 }} />
            {pushed &&
              [0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  cy={60}
                  r={12}
                  fill={DAYS[i].color}
                  stroke={C.ink}
                  strokeWidth={3}
                  initial={{ cx: 10, opacity: 0 }}
                  animate={{ cx: 270, opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.9, delay: 0.15 * i, ease: "easeInOut" }}
                />
              ))}
          </svg>
          <motion.code animate={{ opacity: pushed ? 1 : 0 }}>git push</motion.code>
        </div>
        <div className="gvg-col">
          <motion.div className="gvg-visual" animate={{ opacity: pushed ? 1 : 0.25 }}>
            <Cloud on={pushed} />
          </motion.div>
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }} className="gvg-name" style={{ color: C.green }}>
            GitHub
          </motion.div>
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }} className="gvg-desc">
            Like Google Drive for your snapshots.
          </motion.div>
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }} className="gvg-note">
            Open them from any computer. Work on them with other people.
          </motion.div>
        </div>
      </div>
    </Frame>
  );
}
