import { motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import type { ReactNode } from "react";
import { C, Frame, Link, PosterBand, Reveal, spring, Terminal } from "../components/ui";
import { config } from "../config";
import type { SlideProps } from "../deck/types";
import gitlog from "../generated/gitlog.json";

const LIMITS: { icon: string; title: string; sub: ReactNode; hot?: boolean }[] = [
  { icon: "💾", title: "Work you never committed", sub: "No commit, no history. Ctrl+S alone is not a commit." },
  { icon: "🗄", title: "Your database and users' uploads", sub: "Git keeps your code, not your users' data. Back that up separately." },
  {
    icon: "🔑",
    title: "Secrets you push",
    hot: true,
    sub: (
      <>
        List them in <code className="big-code">.gitignore</code>, the file that tells Git what never to save (like <code>.env</code>). Pushed a key by mistake? Treat it as stolen and make a new one.
      </>
    ),
  },
  { icon: "🤔", title: "Code that looks fine but is wrong", sub: "Git doesn't check if your code is correct, secure or even runs." },
  { icon: "💻", title: "A laptop you never pushed from", sub: "Commits stay on your laptop until you push. Push, then pull on the other computer." },
];

export function LimitsSlide({ step }: SlideProps) {
  return (
    <Frame kicker="Know its limits">
      <div className="limits">
        <Reveal>
          <h2 className="h-lg">
            Git does <span className="hl-red">one job</span>: it keeps the history of your code.
          </h2>
          <p className="lead limits-lead">Here's what it won't do for you:</p>
        </Reveal>
        <div className="limit-list">
          {LIMITS.map((l, i) => (
            <Reveal key={l.title} show={step >= i + 1} className={`limit ${l.hot ? "limit-hot" : ""}`} y={20}>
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
  {
    cmd: "git diff --stat",
    title: "See the size of a change first",
    sub: "Lists every file the AI touched and how many lines. Read the list before you read the code.",
    ai: "List the files you changed and how many lines in each.",
    color: C.blue,
  },
  {
    cmd: "git bisect",
    title: "Find the commit that broke it",
    sub: "Mark one commit good and one bad. Git checks out the middle, you test, and it halves the search until it finds it.",
    ai: "Use git bisect to find which commit broke the gallery.",
    color: C.green,
  },
  {
    cmd: "Protect main on GitHub",
    title: "No AI code ships without a human",
    sub: "Require a pull request and one approval before anything gets into main. AI writes, a human approves.",
    ai: "Open a pull request instead of pushing to main.",
    color: C.red,
  },
];

export function ExpertSlide(_: SlideProps) {
  return (
    <Frame kicker="Going further">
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
              transition={{ ...spring, delay: 0.25 + i * 0.2 }}
            >
              <code className="expert-cmd">{e.cmd}</code>
              <div className="expert-title">{e.title}</div>
              <div className="expert-sub">{e.sub}</div>
              <div className="expert-ai">
                <span className="sparkle">✦</span>
                {e.ai}
              </div>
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
            <p className="lead">
              Open source. Read every change at <Link href={config.links.repo} />
            </p>
          </Reveal>
        </div>
        <div className="deck-log-wrap">
          <motion.div className="log-callouts" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            <span className="callout callout-hash">commit hash: a unique ID ↓</span>
            <span className="callout callout-msg">↓ commit message: what changed</span>
          </motion.div>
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
                <span className="c-yellow">{c.hash}</span> {c.message}
              </motion.div>
            ))}
          </Terminal>
        </div>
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
          <div className="tomorrow-foot">
            <div>
              <b>1.</b> Install Git: <Link href={config.links.gitInstall} />
            </div>
            <div>
              <b>2.</b> Create a free GitHub account: <Link href={config.links.githubSignup}>github.com</Link>
            </div>
            <div className="tomorrow-note">Two separate things. A GitHub account doesn't install Git.</div>
          </div>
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
            <p className="quote">If you have a laptop and an internet connection, you have everything you need.</p>
          </Reveal>
          <Reveal delay={0.8}>
            <p className="quote quote-strong">
              Start today, and learn how to <span className="marker marker-yellow">undo your mistakes.</span>
            </p>
          </Reveal>
          <Reveal delay={1.4}>
            <div className="close-sign">
              <strong>{config.speaker}</strong> · Thank you!
            </div>
            <div className="close-links">
              <Link href={config.links.website} />
              <Link href={config.links.agency} />
              <Link href={config.links.repo} />
            </div>
          </Reveal>
        </div>
        <motion.div className="qr-card" initial={{ opacity: 0, rotate: 6, y: 40 }} animate={{ opacity: 1, rotate: 2, y: 0 }} transition={{ ...spring, delay: 1 }}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              <QRCodeSVG value={url} size={360} marginSize={0} fgColor={C.ink} bgColor="#ffffff" level="M" />
            </a>
          ) : (
            <div className="qr-missing">Set deckUrl in src/config.ts</div>
          )}
          <div className="qr-caption">These slides, with every command and AI prompt</div>
          {url && <div className="qr-url">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>}
        </motion.div>
      </div>
    </div>
  );
}
