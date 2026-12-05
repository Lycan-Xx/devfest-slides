import { motion } from "motion/react";
import { C, Frame, Reveal, spring, Terminal } from "../components/ui";
import type { SlideProps } from "../deck/types";

const EVENTS = [
  { date: "April 2005", text: "Linux developers lose free use of BitKeeper, the tool that tracked their changes.", color: C.red },
  { date: "About 10 days", text: "Linus Torvalds, creator of Linux, writes his own tool.", color: C.yellow },
  { date: "7 April 2005", text: "Git's first commit. Made with Git itself.", color: C.green },
];

export function OriginSlide({ step }: SlideProps) {
  return (
    <Frame kicker="Where Git came from">
      <div className="origin">
        <Reveal>
          <h2 className="h-lg">
            Thousands of people. One project. <em>Nobody breaks anybody's work.</em>
          </h2>
        </Reveal>
        <div className="timeline">
          <svg className="timeline-line" viewBox="0 0 1680 40" width={1680} height={40}>
            <motion.line
              x1={20}
              y1={20}
              x2={1660}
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
          <Terminal title="git log --reverse | head -1" className="first-commit">
            <span className="c-yellow">e83c516</span> Initial revision of "git", the information manager from hell
          </Terminal>
        </Reveal>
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
            <p className="lead">
              Linus joked that he names all his projects after himself. First Linux, now Git.
            </p>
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
          <span className="hard-g-main">Git. Hard G.</span>
          <span className="hard-g-sub">
            GitHub, not <s>“Jithub”</s>.
          </span>
        </Reveal>
      </div>
    </Frame>
  );
}

function Laptop() {
  return (
    <svg viewBox="0 0 520 340" width={520} height={340} aria-hidden>
      <rect x={60} y={20} width={400} height={250} rx={18} fill="#fff" stroke={C.ink} strokeWidth={6} />
      <rect x={10} y={270} width={500} height={40} rx={14} fill={C.ink} />
      <line x1={110} y1={145} x2={410} y2={145} stroke={C.ink} strokeWidth={6} />
      {[110, 210, 310, 410].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={145}
          r={22}
          fill={[C.blue, C.green, C.yellow, C.red][i]}
          stroke={C.ink}
          strokeWidth={5}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ ...spring, delay: 0.3 + i * 0.15 }}
        />
      ))}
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
      <line x1={160} y1={220} x2={430} y2={220} stroke={C.ink} strokeWidth={6} opacity={on ? 1 : 0.15} />
      {[160, 250, 340, 430].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={220}
          r={20}
          fill={[C.blue, C.green, C.yellow, C.red][i]}
          stroke={C.ink}
          strokeWidth={5}
          animate={{ scale: on ? 1 : 0 }}
          transition={{ ...spring, delay: on ? 0.9 + i * 0.12 : 0 }}
        />
      ))}
      {[
        [150, 330],
        [290, 340],
        [430, 330],
      ].map(([x, y], i) => (
        <motion.g key={i} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 20 }} transition={{ ...spring, delay: on ? 1.4 + i * 0.1 : 0 }}>
          <circle cx={x} cy={y - 16} r={14} fill={[C.pink, C.blue, C.green][i]} stroke={C.ink} strokeWidth={4} />
        </motion.g>
      ))}
    </svg>
  );
}

export function GitVsGitHubSlide({ step }: SlideProps) {
  const pushed = step >= 1;
  return (
    <Frame kicker="Two different things">
      <div className="gvg">
        <div className="gvg-col">
          <Laptop />
          <div className="gvg-name" style={{ color: C.blue }}>
            Git
          </div>
          <div className="gvg-desc">Save points on your computer.</div>
          <div className="gvg-note">Each save point is a commit.</div>
        </div>
        <div className="gvg-arrow">
          <svg viewBox="0 0 300 120" width={300} height={120} aria-hidden>
            <motion.path
              d="M10 60 H260"
              stroke={C.ink}
              strokeWidth={6}
              strokeDasharray="12 12"
              animate={{ opacity: pushed ? 1 : 0.15 }}
            />
            <motion.path d="M240 35 L285 60 L240 85" fill="none" stroke={C.ink} strokeWidth={6} animate={{ opacity: pushed ? 1 : 0.15 }} />
            {pushed &&
              [0, 1, 2, 3].map((i) => (
                <motion.circle
                  key={i}
                  cy={60}
                  r={12}
                  fill={[C.blue, C.green, C.yellow, C.red][i]}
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
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }}>
            <Cloud on={pushed} />
          </motion.div>
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }} className="gvg-name" style={{ color: C.green }}>
            GitHub
          </motion.div>
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }} className="gvg-desc">
            Where your save points live online.
          </motion.div>
          <motion.div animate={{ opacity: pushed ? 1 : 0.25 }} className="gvg-note">
            And where the team meets.
          </motion.div>
        </div>
      </div>
    </Frame>
  );
}
