import { motion } from "motion/react";
import { C, Frame, Reveal, spring } from "../components/ui";
import type { SlideProps } from "../deck/types";

const ROLES = [
  { name: "LycanForge", role: "Founder · we build your software and maintain it", color: C.blue },
  { name: "Hacksat Tech", role: "CTO", color: C.green },
  { name: "Kugal Jobs", role: "Co-founder · connecting job seekers and employers", color: C.yellow },
  { name: "Jalolink", role: "Groceries delivered to MAU hostels", color: C.red },
];

export function WhoSlide(_: SlideProps) {
  return (
    <Frame kicker="Who's talking">
      <div className="who">
        <div className="who-left">
          <Reveal>
            <div className="who-hi">Hi, I'm</div>
            <h2 className="who-name">
              Mohammad Sani&nbsp;Bello
            </h2>
            <div className="who-nick">but please, call me Sani.</div>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="who-facts">
              <li>Self-taught full-stack developer</li>
              <li>Chemistry student at MAU</li>
              <li>Started in IT as an apprentice at FCE Yola</li>
            </ul>
          </Reveal>
        </div>
        <div className="who-right">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.name}
              className="role-card"
              style={{ borderColor: C.ink, boxShadow: `10px 10px 0 ${r.color}` }}
              initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ ...spring, delay: 0.35 + i * 0.12 }}
            >
              <div className="role-name">{r.name}</div>
              <div className="role-role">{r.role}</div>
            </motion.div>
          ))}
          <Reveal delay={1} className="who-stakes">
            I build with AI every day. <strong>Most of today comes from things I broke.</strong>
          </Reveal>
        </div>
      </div>
    </Frame>
  );
}

const CODE_BITS = [
  "const app = await ai.build(idea)",
  "export default function Gallery() {",
  "await db.collection('photos').add(file)",
  "npm create vite@latest",
  "<button onClick={upload}>Share</button>",
  "router.get('/api/photos', list)",
  "useEffect(() => load(), [])",
  "git commit -m \"wip\"",
];

export function ShiftSlide({ step }: SlideProps) {
  return (
    <Frame kicker="What changed">
      <div className="shift">
        <div className="code-rain" aria-hidden>
          {CODE_BITS.map((c, i) => (
            <motion.div
              key={i}
              className="code-rain-line"
              style={{ top: 70 + i * 92 }}
              initial={{ x: 2000 }}
              animate={{ x: -1400 }}
              transition={{ duration: 7 + (i % 3) * 2, repeat: Infinity, ease: "linear", delay: i * 0.6 }}
            >
              {c}
            </motion.div>
          ))}
        </div>
        <div className="shift-lines">
          <Reveal>
            <div className="mega">
              Writing code got <span className="marker marker-green">cheap.</span>
            </div>
          </Reveal>
          <Reveal show={step >= 1}>
            <div className="mega">
              Owning code <span className="underline-red">didn't.</span>
            </div>
          </Reveal>
        </div>
      </div>
    </Frame>
  );
}

const LOOP = ["Build", "Ship", "Users", "Bug", "New feature", "Make it faster", "New teammate"];
const LOOP_COLORS = [C.blue, C.green, C.yellow, C.red, C.pink, C.blue, C.green];

export function LoopSlide(_: SlideProps) {
  const R = 330;
  const cx = 460;
  const cy = 420;
  return (
    <Frame kicker="A builder's philosophy">
      <div className="loop">
        <div className="loop-text">
          <Reveal>
            <h2 className="h-xl">
              You never <em>finish</em> building.
            </h2>
          </Reveal>
          <Reveal delay={1.6}>
            <p className="lead">
              Building is day one.
              <br />
              <strong>Maintaining is every other day.</strong>
            </p>
          </Reveal>
        </div>
        <svg className="loop-svg" viewBox="-110 0 1140 840" width={920} height={678}>
          <motion.circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke={C.ink}
            strokeWidth={5}
            strokeDasharray="14 14"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
          />
          <motion.g
            style={{ originX: `${cx}px`, originY: `${cy}px` }}
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          >
            <circle cx={cx} cy={cy - R} r={16} fill={C.ink} />
          </motion.g>
          {LOOP.map((label, i) => {
            const a = (i / LOOP.length) * Math.PI * 2 - Math.PI / 2;
            const x = cx + R * Math.cos(a);
            const y = cy + R * Math.sin(a);
            const w = label.length * 22 + 60;
            return (
              <motion.g
                key={label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ...spring, delay: 0.3 + i * 0.16 }}
                style={{ originX: `${x}px`, originY: `${y}px` }}
              >
                <rect x={x - w / 2} y={y - 36} width={w} height={72} rx={36} fill={LOOP_COLORS[i]} stroke={C.ink} strokeWidth={4} />
                <text x={x} y={y + 12} textAnchor="middle" className="loop-label">
                  {label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
}

export function NewCodeSlide({ step }: SlideProps) {
  return (
    <Frame kicker="A new problem">
      <div className="stack-lines">
        <Reveal>
          <div className="big-row">
            <span className="big-row-text">Code only you understand</span>
            <span className="verdict verdict-gray">bad</span>
          </div>
        </Reveal>
        <Reveal show={step >= 1}>
          <div className="big-row">
            <span className="big-row-text">
              Code <span className="glitch" data-text="nobody">nobody</span> understands. <span className="muted">Not even you.</span>
            </span>
            <span className="verdict verdict-red">new</span>
          </div>
        </Reveal>
        <Reveal show={step >= 1} delay={0.7}>
          <p className="lead">AI wrote it. It worked. You moved on. Until it breaks.</p>
        </Reveal>
      </div>
    </Frame>
  );
}

export function QuestionsSlide({ step }: SlideProps) {
  return (
    <Frame kicker="The test">
      <div className="questions">
        <Reveal>
          <h2 className="h-lg">When AI breaks your app:</h2>
        </Reveal>
        <div className="q-cards">
          {[
            { n: "1", text: "Can you see what changed?", color: C.blue, icon: "👁" },
            { n: "2", text: "Can you undo it?", color: C.green, icon: "↺" },
          ].map((q, i) => (
            <motion.div
              key={q.n}
              className="q-card"
              style={{ boxShadow: `14px 14px 0 ${q.color}` }}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.3 + i * 0.25 }}
            >
              <div className="q-n" style={{ background: q.color }}>
                {q.n}
              </div>
              <div className="q-text">{q.text}</div>
              <div className="q-icon">{q.icon}</div>
            </motion.div>
          ))}
        </div>
        <Reveal show={step >= 1}>
          <p className="answer">
            <span className="answer-git">Git</span> is how you answer <strong>yes</strong> to both.
          </p>
        </Reveal>
      </div>
    </Frame>
  );
}
