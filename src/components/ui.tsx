import { motion, type Transition } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { config } from "../config";

export const C = {
  blue: "#4285F4",
  red: "#EA4335",
  yellow: "#F9AB00",
  green: "#34A853",
  pink: "#F49AC2",
  ink: "#0F1512",
};

export const spring: Transition = { type: "spring", stiffness: 140, damping: 20 };

/** Fades and lifts content in when `show` turns true. Keeps its space so nothing jumps. */
export function Reveal({
  show = true,
  delay = 0,
  y = 28,
  children,
  className,
  style,
}: {
  show?: boolean;
  delay?: number;
  y?: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ ...spring, delay: show ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

/** The DevFest 2026 poster's row of shapes, drawn in code. */
export function PosterBand({ height = 64 }: { height?: number }) {
  const h = height;
  const shapes: ReactNode[] = [];
  const unit = h * 1.6;
  const pattern = ["diamond", "diamond", "block", "block", "slash", "slash", "block", "block", "tri", "tri"] as const;
  const colors = [C.red, C.red, C.yellow, C.yellow, C.blue, C.blue, C.green, C.green, C.pink, C.pink];
  let x = 0;
  for (let rep = 0; rep < 2; rep++) {
    pattern.forEach((p, i) => {
      const col = colors[i];
      const key = `${rep}-${i}`;
      const d = 0.03 * (rep * 10 + i);
      let node: ReactNode;
      if (p === "diamond") node = <path d={`M${x} 0 L${x + unit} 0 L${x + unit / 2} ${h} Z`} fill={col} stroke={C.ink} strokeWidth={3} />;
      else if (p === "block")
        node = (
          <path
            d={`M${x} 0 H${x + unit} V${h * 0.6} H${x + unit * 0.75} V${h} H${x + unit * 0.55} V${h * 0.6} H${x + unit * 0.45} V${h} H${x + unit * 0.25} V${h * 0.6} H${x} Z`}
            fill={col}
            stroke={C.ink}
            strokeWidth={3}
          />
        );
      else if (p === "slash") node = <path d={`M${x + unit * 0.15} 0 H${x + unit * 0.55} L${x + unit * 0.85} ${h} H${x + unit * 0.45} Z`} fill={col} stroke={C.ink} strokeWidth={3} />;
      else node = <path d={`M${x} 0 L${x + unit} 0 L${x + unit / 2} ${h * 0.9} Z`} fill={col} stroke={C.ink} strokeWidth={3} />;
      shapes.push(
        <motion.g key={key} initial={{ y: -h * 1.2 }} animate={{ y: 0 }} transition={{ ...spring, delay: d }}>
          {node}
        </motion.g>,
      );
      x += unit * (p === "slash" ? 0.7 : 1.05);
    });
  }
  return (
    <svg className="poster-band" viewBox={`0 0 1920 ${h + 4}`} preserveAspectRatio="xMidYMin slice" height={h + 4} width={1920}>
      {shapes}
    </svg>
  );
}

/** Three linked dots: a tiny commit graph used as the deck's logo. */
export function GitMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <path d="M8 16 L24 8 M8 16 L24 24" stroke={C.ink} strokeWidth={2.5} />
      <circle cx={8} cy={16} r={5} fill={C.blue} stroke={C.ink} strokeWidth={2} />
      <circle cx={24} cy={8} r={5} fill={C.green} stroke={C.ink} strokeWidth={2} />
      <circle cx={24} cy={24} r={5} fill={C.red} stroke={C.ink} strokeWidth={2} />
    </svg>
  );
}

/** Standard layout for content slides: a slim header and a padded body. */
export function Frame({
  kicker,
  children,
  className = "",
  dark = false,
}: {
  kicker?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={`frame ${dark ? "frame-dark" : ""} ${className}`}>
      <header className="frame-head">
        <div className="brand">
          <GitMark size={34} />
          <span>{config.event}</span>
        </div>
        {kicker && <div className="kicker">{kicker}</div>}
      </header>
      <div className="frame-body">{children}</div>
    </div>
  );
}

export function Terminal({
  title = "bash",
  children,
  className = "",
  style,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`terminal ${className}`} style={style}>
      <div className="terminal-bar">
        <i style={{ background: C.red }} />
        <i style={{ background: C.yellow }} />
        <i style={{ background: C.green }} />
        <span>{title}</span>
      </div>
      <div className="terminal-body">{children}</div>
    </div>
  );
}

/** Image that shows a clear "add this file" card instead of a broken icon when missing. */
export function Media({ src, alt, className, caption }: { src: string; alt: string; className?: string; caption?: string }) {
  return (
    <div className={`media ${className ?? ""}`}>
      <img
        src={src}
        alt={alt}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
          (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex";
        }}
      />
      <div className="media-missing">
        <strong>{alt}</strong>
        <code>public/{src}</code>
        {caption && <span>{caption}</span>}
      </div>
    </div>
  );
}

/** A link that opens in a new tab. Shows the address without https:// unless children are given. */
export function Link({ href, children, className = "" }: { href: string; children?: ReactNode; className?: string }) {
  return (
    <a className={`link ${className}`} href={href} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
      {children ?? href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
    </a>
  );
}
