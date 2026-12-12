"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useMouseEffects } from "@/components/animation-toggle";
import { usePageVisible } from "@/lib/page-visibility";
import { NineMark } from "@/components/brand";
import { GitHubIcon } from "@/components/icons";
import { Database, Globe2, Boxes } from "lucide-react";

const routes = [
  "M92 172l92 46q10 5 20 0l44 -22 88 44",
  "M55 348l98 -49q10 -5 20 0l53 26 114 -57",
  "M624 129l-85 43q-10 5 -10 15v20q0 10 -10 15l-81 41",
  "M640 343l-76 -38q-10 -5 -20 0l-37 18q-10 5 -20 0l-89 -45",
  "M228 414l70 -35q10 -5 10 -15v-41l63 -32",
  "M498 422l-61 -30q-10 -5 -10 -15v-38l-60 -30",
];
const peripherals = [
  { x: 92, y: 170, Icon: GitHubIcon, hue: "#e5f1ff" },
  { x: 624, y: 128, Icon: Boxes, hue: "#9eb5ff" },
  { x: 640, y: 342, Icon: Database, hue: "#63f1d4" },
  { x: 55, y: 347, Icon: Globe2, hue: "#78d8ff" },
];

function Blade({ top, index }: { top: boolean; index: number }) {
  return (
    <g className="rack-blade" style={{ animationDelay: `-${index * 0.48}s` }}>
      <path d="M-145 0v30q0 8 12 14L-14 103q14 7 28 0l119-59q12-6 12-14V0Z" fill="url(#rack-edge)" stroke="#497b92" />
      <path d="M0 74v32q-6 0-14-3l-119-59q-12-6-12-14V0" fill="#152738" opacity=".6" />
      <path d="M-145 8q0 7 12 13L-14 80q14 7 28 0l119-59q12-6 12-13" fill="none" stroke="url(#rack-light)" strokeWidth="2" />
      <g transform="matrix(1 .5 0 1 -125 33)">
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 6} width="2.6" height="10" rx="1.3" fill="#071624" stroke="#607987" strokeWidth=".45" />)}
        {[0, 1, 2].map(i => <circle key={i} className="rack-led" cx={86 + i * 8} cy="5" r="2" fill={i === 0 ? "#a3acff" : "#71ffde"} style={{ animationDelay: `-${index + i * 0.65}s` }} />)}
      </g>
      <g transform="matrix(1 -.5 0 1 19 96)">
        <rect y="-5" width="104" height="6" rx="3" fill="#081e2f" />
        <path d="M5 -2h32m8 0h8m7 0h4" stroke="#62f3dc" strokeWidth="2" strokeLinecap="round" />
        <circle cx="115" cy="-2" r="2" fill="#9dacbc" />
      </g>
      <use href="#rack-face" fill={top ? "url(#rack-cover)" : "#1c6471"} stroke="#8ac4cc" strokeWidth="1.5" />
      <use href="#rack-face" transform="scale(.92)" fill={top ? "url(#rack-inset)" : "#102237"} stroke="#58e1d3" strokeOpacity=".7" />
      {top && <>
        <use href="#rack-face" transform="scale(.78)" fill="none" stroke="#9ceee7" strokeOpacity=".26" strokeDasharray="2 5" />
        <g transform="matrix(1 .5 -1 .5 0 0)">
          <NineMark x="-42" y="-55" width="84" height="109" color="#e5fffd" title="" />
        </g>
        {[-1, 1].map(side => <g key={side} fill="#b9fff6">
          <circle cx={side * 117} r="2.2" /><circle cy={side * 59} r="2.2" />
        </g>)}
      </>}
    </g>
  );
}

export function DeploymentArt() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const mouse = useMouseEffects();
  const running = visible && pageVisible && !reduced;

  useEffect(() => {
    const art = ref.current;
    const hero = art?.parentElement;
    if (!hero || !art || !mouse || !running) return;
    const reset = () => {
      art.style.removeProperty("--dx");
      art.style.removeProperty("--dy");
    };
    const follow = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      art.style.setProperty("--dx", `${((e.clientX - bounds.left) / bounds.width - 0.5) * 22}px`);
      art.style.setProperty("--dy", `${((e.clientY - bounds.top) / bounds.height - 0.5) * 16}px`);
    };
    hero.addEventListener("pointermove", follow);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", follow);
      hero.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [mouse, running]);

  return (
    <div ref={ref} className="deploy-art" data-running={running} aria-hidden="true">
      <svg viewBox="-20 0 740 478" fill="none" className="w-full overflow-visible">
        <defs>
          <linearGradient id="rack-edge">
            <stop stopColor="#335068" /><stop offset=".46" stopColor="#21384a" /><stop offset=".5" stopColor="#435d76" /><stop offset=".56" stopColor="#1c3246" /><stop offset="1" stopColor="#0d1d30" />
          </linearGradient>
          <linearGradient id="rack-cover" x2=".85" y2="1">
            <stop stopColor="#528d99" /><stop offset=".45" stopColor="#1e4156" /><stop offset="1" stopColor="#6092a8" />
          </linearGradient>
          <linearGradient id="rack-inset" x2=".85" y2="1">
            <stop stopColor="#183a50" /><stop offset=".6" stopColor="#103344" /><stop offset="1" stopColor="#237a7d" />
          </linearGradient>
          <linearGradient id="rack-light">
            <stop stopColor="#829cff" /><stop offset=".36" stopColor="#89ccff" /><stop offset=".6" stopColor="#b2fff1" /><stop offset="1" stopColor="#19f1c1" />
          </linearGradient>
          <radialGradient id="rack-aura">
            <stop stopColor="#40e8cb" stopOpacity=".46" /><stop offset="1" stopColor="#36d6dc" stopOpacity="0" />
          </radialGradient>
          <pattern id="rack-grid" width="88" height="44" patternUnits="userSpaceOnUse">
            <path d="M0 0l88 44M88 0 0 44" stroke="currentColor" strokeWidth=".7" />
            <circle cx="44" cy="22" r="1.6" fill="currentColor" />
          </pattern>
          <path id="rack-face" d="M-133-10-14-69q14-7 28 0l119 59q24 12 0 24L14 73q-14 7-28 0l-119-59q-24-12 0-24Z" />
        </defs>
        <rect className="rack-plane" x="-150" y="-40" width="1000" height="580" fill="url(#rack-grid)" />
        <ellipse cx="355" cy="295" rx="335" ry="180" fill="url(#rack-aura)" />
        <g className="rack-traces" stroke="currentColor" strokeLinecap="round">
          {routes.map((d, i) => <g key={d} style={{ color: i % 2 ? "var(--green)" : "var(--blue)" }}>
            <path d={d} opacity=".42" strokeWidth="1.6" />
            <path d={d} transform="translate(0 8)" opacity=".35" strokeWidth=".9" />
            <path className="rack-packet" d={d} pathLength="100" strokeDasharray="9 91" strokeWidth="3" style={{ animationDelay: `-${i * .71}s` }} />
          </g>)}
        </g>
        {[[228, 414], [498, 422]].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="7" stroke="var(--green)" opacity=".55" />
            <circle cx={x} cy={y} r="3" fill="var(--green)" />
          </g>
        ))}
        {peripherals.map(({ x, y, Icon, hue }, i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="rack-satellite" style={{ animationDelay: `-${i * 1.15}s` }}>
              <use href="#rack-face" transform="translate(0 9) scale(.37)" fill="#112239" stroke={hue} strokeWidth="3" />
              <use href="#rack-face" transform="scale(.37)" fill="url(#rack-inset)" stroke={hue} strokeWidth="3" />
              <Icon x="-17" y="-17" width="34" height="34" color={hue} />
            </g>
          </g>
        ))}
        <g transform="translate(352 268)">
          <use href="#rack-face" transform="translate(0 36) scale(1.34)" stroke="var(--green)" opacity=".45" strokeDasharray="4 5" />
          <use href="#rack-face" transform="translate(0 36) scale(1.16)" stroke="var(--green)" opacity=".6" />
          <ellipse cy="40" rx="198" ry="111" fill="url(#rack-aura)" />
          <g className="rack-core">
            {[0, 1, 2].map(i => <g key={i} transform={`translate(0 ${-12 - i * 59})`}><Blade top={i === 2} index={i} /></g>)}
          </g>
        </g>
        {[[190, 103], [478, 65], [524, 371], [161, 367], [587, 230], [128, 255], [311, 43], [415, 418]].map(([x, y], i) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            <path className="rack-spark" d="M-4 0H4M0-4V4" stroke="var(--green)" strokeWidth="1.6" style={{ animationDelay: `-${i * .95}s` }} />
          </g>)}
      </svg>
    </div>
  );
}
