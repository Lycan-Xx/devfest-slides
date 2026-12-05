import { motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { C, Frame, PosterBand, Reveal, spring, Terminal } from "../components/ui";
import { config } from "../config";
import type { SlideProps } from "../deck/types";
import gitlog from "../generated/gitlog.json";

const LIMITS = [
  { icon: "💾", title: "Work you never committed", sub: "No save point, no rescue." },
  { icon: "🗄", title: "Your database and users' uploads", sub: "Photos in Firebase are not in Git. Back them up separately." },
  { icon: "🔑", title: "Secrets you pushed", sub: "A key on GitHub stays in history. Make a new one. Use .gitignore." },
  { icon: "🤔", title: "Code that looks fine but is wrong", sub: "Git shows what changed. Deciding if it's right is your job." },
  { icon: "💻", title: "A laptop you never pushed from", sub: "If it dies, your save points die with it." },
];

export function LimitsSlide({ step }: SlideProps) {
  return (
    <Frame kicker="Honesty slide">
      <div className="limits">
        <Reveal>
          <h2 className="h-lg">
            Git is <span className="hl-red">not</span> magic. It can't save you from:
          </h2>
        </Reveal>
        <div className="limit-list">
          {LIMITS.map((l, i) => (
            <Reveal key={l.title} show={step >= i + 1} className="limit" y={20}>
              <span className="limit-icon">{l.icon}</span>
              <div>
                <div className="limit-title">{l.title}</div>
                <div className="limit-sub">{l.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const EXPERT = [
  { cmd: "git diff --stat", title: "Size up big AI changes first", sub: "See which files moved before reading lines.", color: C.blue },
  { cmd: "git bisect", title: "Find the commit that broke it", sub: "Binary search: 100 commits, about 7 tests.", color: C.green },
  { cmd: "Protected main", title: "Require a PR and a human review", sub: "AI writes. A human signs off.", color: C.yellow },
  { cmd: "Agents = junior devs", title: "Own branch, limited access", sub: "No direct push to main. Ever.", color: C.red },
];

export function ExpertSlide(_: SlideProps) {
  return (
    <Frame kicker="For experienced devs">
      <div className="expert">
        <Reveal>
          <h2 className="h-lg">If you already use Git every day:</h2>
        </Reveal>
        <div className="expert-grid">
          {EXPERT.map((e, i) => (
            <motion.div
              key={e.cmd}
              className="expert-card"
              style={{ boxShadow: `12px 12px 0 ${e.color}` }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.25 + i * 0.15 }}
            >
              <code className="expert-cmd">{e.cmd}</code>
              <div className="expert-title">{e.title}</div>
              <div className="expert-sub">{e.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const HIGHLIGHT = /(break|broke|bug|fix|restore|revert|undo)/i;

export function DeckRepoSlide(_: SlideProps) {
  const commits = gitlog.commits as { hash: string; date: string; message: string }[];
  return (
    <Frame kicker="Practice what you preach">
      <div className="deckrepo">
        <div className="deckrepo-left">
          <Reveal>
            <h2 className="h-lg">This presentation is a Git&nbsp;repo.</h2>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="commit-count">
              <motion.span initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.4 }}>
                {gitlog.count || "—"}
              </motion.span>
              <small>commits and counting</small>
            </div>
          </Reveal>
          <Reveal delay={0.5}>
            <p className="lead">Read live from this deck's own history every time it's built.</p>
          </Reveal>
        </div>
        <Terminal title="git log --oneline" className="deck-log">
          {commits.length === 0 && <div className="c-dim">Run npm run build inside the Git repo to fill this in.</div>}
          {commits.map((c, i) => (
            <motion.div
              key={c.hash}
              className={`log-line ${HIGHLIGHT.test(c.message) ? "log-hot" : ""}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.06 }}
            >
              <span className="c-yellow">{c.hash}</span> <span className="c-dim">{c.date}</span> {c.message}
            </motion.div>
          ))}
        </Terminal>
      </div>
    </Frame>
  );
}

const TOMORROW = [
  { text: "Commit before you prompt.", color: C.blue },
  { text: "Read the diff before you accept.", color: C.green },
  { text: "Push to GitHub before you sleep.", color: C.red },
];

export function TomorrowSlide(_: SlideProps) {
  return (
    <Frame kicker="Start tomorrow">
      <div className="tomorrow">
        <Reveal>
          <div className="tomorrow-kicker">If you forget everything else:</div>
        </Reveal>
        {TOMORROW.map((t, i) => (
          <motion.div
            key={t.text}
            className="tomorrow-line"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...spring, delay: 0.4 + i * 0.6 }}
          >
            <span className="tomorrow-n" style={{ background: t.color }}>
              {i + 1}
            </span>
            {t.text}
          </motion.div>
        ))}
        <Reveal delay={2.4}>
          <p className="tomorrow-foot">
            Free account at <b>github.com</b> · Install Git from <b>git-scm.com</b>
          </p>
        </Reveal>
      </div>
    </Frame>
  );
}

export function CloseSlide(_: SlideProps) {
  const url = config.deckUrl || (location.protocol.startsWith("http") ? location.origin + location.pathname : "");
  return (
    <div className="close-slide">
      <PosterBand />
      <div className="close-wrap">
        <div className="close-quote">
          <Reveal delay={0.2}>
            <p className="quote">You don't need a CS degree to build something useful.</p>
          </Reveal>
          <Reveal delay={0.8}>
            <p className="quote quote-strong">
              You just need to start, and know how to <span className="marker marker-yellow">undo your mistakes.</span>
            </p>
          </Reveal>
          <Reveal delay={1.4}>
            <div className="close-sign">
              <strong>{config.speaker}</strong> · {config.github} · Thank you!
            </div>
          </Reveal>
        </div>
        <motion.div className="qr-card" initial={{ opacity: 0, rotate: 6, y: 40 }} animate={{ opacity: 1, rotate: 2, y: 0 }} transition={{ ...spring, delay: 1 }}>
          {url ? <QRCodeSVG value={url} size={380} marginSize={0} fgColor={C.ink} bgColor="#ffffff" level="M" /> : <div className="qr-missing">Set deckUrl in src/config.ts</div>}
          <div className="qr-caption">Every slide, command and AI prompt</div>
          {url && <div className="qr-url">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>}
        </motion.div>
      </div>
    </div>
  );
}
