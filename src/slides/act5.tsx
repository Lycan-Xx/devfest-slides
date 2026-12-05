import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { C, Frame, Reveal, spring } from "../components/ui";
import type { SlideProps } from "../deck/types";

export const HABITS = [
  { n: 1, title: "Save before you prompt", color: C.blue },
  { n: 2, title: "Read the diff", color: C.green },
  { n: 3, title: "Undo without fear", color: C.yellow },
  { n: 4, title: "Branch for experiments", color: C.red },
  { n: 5, title: "Push it to GitHub", color: C.pink },
];

export function HabitsOverviewSlide(_: SlideProps) {
  return (
    <Frame kicker="Five habits">
      <div className="habits-overview">
        <Reveal>
          <h2 className="h-lg">Five habits. Each one: the idea, the command, and what to tell your AI.</h2>
        </Reveal>
        <div className="habit-list">
          {HABITS.map((h, i) => (
            <motion.div
              key={h.n}
              className="habit-pill"
              style={{ boxShadow: `10px 10px 0 ${h.color}` }}
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.3 + i * 0.14 }}
            >
              <span className="habit-n" style={{ background: h.color }}>
                {h.n}
              </span>
              {h.title}
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function HabitCard({
  n,
  definition,
  idea,
  ideaIcon,
  command,
  prompt,
  visual,
}: {
  n: number;
  definition: ReactNode;
  idea: ReactNode;
  ideaIcon: string;
  command: ReactNode;
  prompt: string;
  visual: ReactNode;
}) {
  const h = HABITS[n - 1];
  return (
    <Frame kicker={`Habit ${n} of 5`}>
      <div className="habit">
        <div className="habit-head">
          <Reveal>
            <span className="habit-badge" style={{ background: h.color }}>
              {n}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h-lg">{h.title}</h2>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="habit-def">
          {definition}
        </Reveal>
        <div className="habit-grid">
          <div className="habit-rows">
            <Reveal delay={0.2} className="h-row">
              <div className="h-label">The idea</div>
              <div className="h-idea">
                <span className="h-icon">{ideaIcon}</span>
                <span>{idea}</span>
              </div>
            </Reveal>
            <Reveal delay={0.45} className="h-row">
              <div className="h-label">The command</div>
              <div className="h-cmd">{command}</div>
            </Reveal>
            <Reveal delay={0.7} className="h-row">
              <div className="h-label">Say to your AI</div>
              <div className="h-prompt">
                <span className="sparkle">✦</span>
                {prompt}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.35} className="habit-visual">
            {visual}
          </Reveal>
        </div>
      </div>
    </Frame>
  );
}

const Cmd = ({ children }: { children: ReactNode }) => (
  <div className="cmd-line">
    <span className="c-green">$</span> {children}
  </div>
);

function JobCard() {
  return (
    <motion.div className="jobcard" initial={{ rotate: -4 }} animate={{ rotate: -2 }}>
      <div className="jobcard-head">JOB CARD · before repair</div>
      {["Screen", "Speaker", "Charging port", "Camera"].map((x, i) => (
        <motion.div key={x} className="jobcard-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.2 }}>
          <span>{x}</span>
          <span className="tick">✓ working</span>
        </motion.div>
      ))}
      <motion.div className="jobcard-stamp" initial={{ scale: 2, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ ...spring, delay: 1.6 }}>
        = a commit
      </motion.div>
    </motion.div>
  );
}

export function Habit1Slide(_: SlideProps) {
  return (
    <HabitCard
      n={1}
      definition={<><b>Commit</b> = a save point, with a note saying what changed.</>}
      ideaIcon="📋"
      idea={<>A phone repairer's job card: write down what works <em>before</em> you open the phone.</>}
      command={
        <>
          <Cmd>git add -A</Cmd>
          <Cmd>
            git commit -m <span className="c-yellow">"Gallery working, before AI redesign"</span>
          </Cmd>
        </>
      }
      prompt="Before you change anything, commit everything as it is now with a clear message."
      visual={<JobCard />}
    />
  );
}

function DiffView() {
  const lines: [string, string][] = [
    [" ", "export function Gallery({ photos }) {"],
    ["-", "  return <Grid items={photos} columns={3} />"],
    ["+", "  return <Masonry items={photos} gap={24} />"],
    [" ", "}"],
  ];
  return (
    <div className="diff">
      <div className="diff-file">src/Gallery.tsx</div>
      {lines.map(([k, t], i) => (
        <motion.div
          key={i}
          className={`diff-line ${k === "-" ? "del" : k === "+" ? "add" : ""}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 + i * 0.15 }}
        >
          <span className="diff-k">{k}</span>
          {t}
        </motion.div>
      ))}
      <motion.div className="diff-stat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        <div>
          src/Gallery.tsx <b className="c-green">+12</b> <b className="c-red">-9</b>
        </div>
        <div>
          src/styles.css <b className="c-green">+40</b> <b className="c-red">-3</b>
        </div>
        <motion.div className="diff-warn" initial={{ scale: 0.9 }} animate={{ scale: [0.9, 1.05, 1] }} transition={{ delay: 1.9, duration: 0.5 }}>
          src/auth/login.ts <b className="c-green">+2</b> <b className="c-red">-31</b> <span>← you never asked for this</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Habit2Slide(_: SlideProps) {
  return (
    <HabitCard
      n={2}
      definition={<><b>Diff</b> = the before-and-after of every line that changed. Red was removed, green was added.</>}
      ideaIcon="🧾"
      idea="Count your change before you leave the shop."
      command={
        <>
          <Cmd>
            git status <span className="c-dim"># which files changed</span>
          </Cmd>
          <Cmd>
            git diff <span className="c-dim"># which lines changed</span>
          </Cmd>
        </>
      }
      prompt="List every file you changed and explain each change in one sentence. Don't change anything else."
      visual={<DiffView />}
    />
  );
}

function UndoVisual() {
  const xs = [70, 220, 370, 560];
  return (
    <svg viewBox="0 0 640 400" width={640} height={400} className="undo-svg" aria-hidden>
      <defs>
        <marker id="undo-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={C.ink} />
        </marker>
      </defs>
      <line x1={70} y1={260} x2={560} y2={260} stroke={C.ink} strokeWidth={6} />
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy={260} r={26} fill={i === 3 ? C.red : C.green} stroke={C.ink} strokeWidth={5} />
      ))}
      <text x={560} y={335} textAnchor="middle" className="svg-label c-red-fill">
        broken
      </text>
      <text x={370} y={335} textAnchor="middle" className="svg-label">
        last save
      </text>
      <path d="M560 224 C540 100 390 100 374 222" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" markerEnd="url(#undo-arrow)" />
      <text x={466} y={92} textAnchor="middle" className="svg-label">
        undo
      </text>
      <motion.circle
        r={15}
        fill={C.yellow}
        stroke={C.ink}
        strokeWidth={4}
        initial={{ cx: 560, cy: 224, opacity: 0 }}
        animate={{ cx: [560, 545, 466, 390, 374], cy: [224, 150, 128, 150, 222], opacity: [0, 1, 1, 1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function Habit3Slide(_: SlideProps) {
  return (
    <HabitCard
      n={3}
      definition={<><b>Restore</b> throws away changes you haven't committed. <b>Revert</b> cancels a commit you already made.</>}
      ideaIcon="↩"
      idea="Ctrl+Z for your whole project, not just one file."
      command={
        <>
          <Cmd>
            git restore . <span className="c-dim"># not saved yet</span>
          </Cmd>
          <Cmd>
            git revert &lt;id&gt; <span className="c-dim"># committed</span>
          </Cmd>
        </>
      }
      prompt="Throw away all changes since my last commit. Tell me the command before you run it."
      visual={<UndoVisual />}
    />
  );
}

/** Habit 4's diagram: main, a feature branch, then either a merge or a deleted branch. */
export function BranchDiagram({ step }: { step: number }) {
  const branched = step >= 1;
  const merged = step === 2;
  const deleted = step >= 3;
  const mainY = 300;
  const brY = 130;
  const branchColor = deleted ? "#9AA59E" : C.red;
  return (
    <svg viewBox="0 0 820 420" width={820} height={420} aria-hidden className="branch-svg">
      <text x={30} y={mainY + 70} className="svg-label">
        main
      </text>
      <motion.line x1={40} y1={mainY} x2={merged ? 720 : 560} y2={mainY} stroke={C.ink} strokeWidth={7} strokeLinecap="round" animate={{ x2: merged ? 720 : 560 }} transition={spring} />
      {[80, 220, 360].map((x, i) => (
        <circle key={x} cx={x} cy={mainY} r={24} fill={[C.blue, C.green, C.yellow][i]} stroke={C.ink} strokeWidth={5} />
      ))}
      <AnimatePresence>
        {branched && (
          <motion.g key="branch" initial={{ opacity: 0 }} animate={{ opacity: deleted ? 0.45 : 1 }} exit={{ opacity: 0 }}>
            <motion.path
              d={`M360 ${mainY} C420 ${mainY} 410 ${brY} 470 ${brY} H640`}
              fill="none"
              stroke={branchColor}
              strokeWidth={7}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7 }}
              strokeDasharray={deleted ? "14 12" : undefined}
            />
            {[490, 620].map((x, i) => (
              <motion.circle
                key={x}
                cx={x}
                cy={brY}
                r={22}
                fill={deleted ? "#C9D1CC" : C.pink}
                stroke={C.ink}
                strokeWidth={5}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...spring, delay: 0.5 + i * 0.2 }}
              />
            ))}
            <text x={470} y={brY - 44} className="svg-label mono" fill={deleted ? "#7B8780" : C.ink}>
              feature/search
            </text>
          </motion.g>
        )}
        {merged && (
          <motion.g key="merge" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.path
              d={`M640 ${brY} C690 ${brY} 680 ${mainY} 720 ${mainY}`}
              fill="none"
              stroke={C.red}
              strokeWidth={7}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.circle cx={720} cy={mainY} r={32} fill={C.green} stroke={C.ink} strokeWidth={6} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.5 }} />
            <motion.text x={720} y={mainY + 80} textAnchor="middle" className="svg-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
              merged ✓
            </motion.text>
          </motion.g>
        )}
        {deleted && (
          <motion.g key="deleted" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} style={{ originX: "560px", originY: `${brY}px` }}>
            <path d={`M520 ${brY - 40} L600 ${brY + 40} M600 ${brY - 40} L520 ${brY + 40}`} stroke={C.red} strokeWidth={12} strokeLinecap="round" />
            <text x={560} y={brY + 90} textAnchor="middle" className="svg-label c-red-fill">
              deleted. main is fine.
            </text>
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

export function Habit4Slide({ step }: SlideProps) {
  return (
    <HabitCard
      n={4}
      definition={<><b>Branch</b> = a parallel copy of your project. Experiment there while <b>main</b> stays safe.</>}
      ideaIcon="✂"
      idea="A tailor never cuts the original pattern. He traces a copy and cuts that."
      command={
        <>
          <Cmd>git switch -c feature/search</Cmd>
          <div className="cmd-comment"># works? merge it</div>
          <Cmd>git switch main</Cmd>
          <Cmd>git merge feature/search</Cmd>
          <div className="cmd-comment"># a mess? delete it</div>
          <Cmd>git branch -D feature/search</Cmd>
        </>
      }
      prompt="Create a new branch called feature/search and do all the work there. Don't touch main."
      visual={<BranchDiagram step={step} />}
    />
  );
}

function PushVisual() {
  return (
    <div className="push-visual">
      <div className="push-row">
        <span className="push-icon">💻</span>
        <div className="push-bar">
          <motion.div
            className="push-fill"
            initial={{ width: "0%" }}
            animate={{ width: ["0%", "100%", "100%"] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1, times: [0, 0.7, 1] }}
          />
        </div>
        <span className="push-icon">☁</span>
      </div>
      <div className="push-term">
        <div>
          <span className="c-green">$</span> git push
        </div>
        <div className="c-dim">Writing objects: 100% (42/42), done.</div>
        <div className="c-dim">To github.com/you/photo-app.git</div>
        <div>
          {"   "}a1b2c3d..e4f5a6b <span className="c-green">main -&gt; main</span>
        </div>
      </div>
      <div className="push-caption">Laptop dies? Clone it back in one command.</div>
    </div>
  );
}

export function Habit5Slide(_: SlideProps) {
  return (
    <HabitCard
      n={5}
      definition={<><b>Push</b> = upload your commits to GitHub. <b>Pull</b> = download them on another computer.</>}
      ideaIcon="💬"
      idea="WhatsApp chat backup: the phone falls in water, your chats come back."
      command={
        <>
          <Cmd>git push</Cmd>
          <Cmd>
            git push -u origin main <span className="c-dim"># 1st time</span>
          </Cmd>
        </>
      }
      prompt="Create a private GitHub repository for this project and push my code to it."
      visual={<PushVisual />}
    />
  );
}
