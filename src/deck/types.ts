import type { ReactNode } from "react";

export type SlideProps = {
  /** Current build step on this slide, starting at 0. */
  step: number;
  /** True when rendered as a small preview (presenter view). Animations should settle instantly. */
  preview?: boolean;
};

export type SlideDef = {
  id: string;
  /** Short name shown in the presenter view. */
  title: string;
  /** How many clicks this slide has. 1 means no builds. */
  steps: number;
  /** Speaker cues shown in the presenter view, one per build step where it helps. */
  notes: string[];
  /** Planned time on this slide, in seconds, for the presenter pacing bar. */
  seconds: number;
  /** Which act of the talk this slide belongs to. */
  act: string;
  render: (props: SlideProps) => ReactNode;
};
