"use client";

import { Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { usePageVisible } from "@/lib/page-visibility";

export function TemplateRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const label = paused ? "Play app carousel" : "Pause app carousel";
  return (
    <>
      <div ref={ref} className="marquee" data-running={visible && pageVisible && !paused && !reduced}>
        <ul className="marquee-track">{children}</ul>
      </div>
      {!reduced && <button className="stream-control" aria-label={label} title={label} onClick={() => setPaused(p => !p)}>
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>}
    </>
  );
}
