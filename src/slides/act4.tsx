import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { C, Frame, Media, Reveal } from "../components/ui";
import { config } from "../config";
import type { SlideProps } from "../deck/types";

/**
 * Plays the recorded break-and-restore demo. Space, Enter or K play and pause it
 * (arrows and clickers still change slides). If the video file is missing or won't
 * play, it falls back to the two screenshots.
 */
export function VideoSlide({ preview }: SlideProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== " " && e.key !== "Enter" && e.key !== "k" && e.key !== "K") return;
      const v = ref.current;
      if (!v || failed) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (v.paused) v.play().catch(() => setFailed(true));
      else v.pause();
    };
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [preview, failed]);

  return (
    <Frame kicker="The demo" dark>
      <div className="video-slide">
        <Reveal>
          <h2 className="h-lg on-dark">
            Let's watch AI <span className="c-red">break</span> something.
          </h2>
        </Reveal>
        {!failed ? (
          <motion.div className="video-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <video
              ref={ref}
              src={config.media.demoVideo}
              preload="auto"
              playsInline
              muted={preview}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onError={() => setFailed(true)}
              onClick={() => (ref.current?.paused ? ref.current.play() : ref.current?.pause())}
            />
            {!playing && (
              <button className="play" onClick={() => ref.current?.play().catch(() => setFailed(true))} aria-label="Play demo">
                ▶
              </button>
            )}
          </motion.div>
        ) : (
          <div className="fallback">
            <div className="fallback-card">
              <div className="fallback-label" style={{ background: C.red }}>
                After AI's changes
              </div>
              <Media src={config.media.broken} alt="Screenshot: broken gallery" />
            </div>
            <div className="fallback-arrow">
              <code>git restore .</code>
              <span>→</span>
            </div>
            <div className="fallback-card">
              <div className="fallback-label" style={{ background: C.green }}>
                One command later
              </div>
              <Media src={config.media.restored} alt="Screenshot: restored gallery" />
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}
