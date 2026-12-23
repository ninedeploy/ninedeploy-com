import { NineMark } from "@/components/brand";
import type { Shape } from "./maps";

function Layer({ y }: { y: number }) {
  return (
    <g transform={`translate(0 ${y})`} stroke="currentColor" strokeLinejoin="round">
      <path d="M12 61 60 84 108 61V72L60 96 12 72Z" fill="#101933" />
      <path d="M60 84V96L108 72V61Z" fill="currentColor" opacity=".32" />
      <path d="M12 61 60 37 108 61 60 85Z" fill="#182344" />
      <path d="M12 61 60 37 108 61 60 85Z" fill="currentColor" opacity=".22" />
      <path d="M21 71l5 2.5m4 2 3 1.5m40 6 24-12" strokeWidth="2.5" />
    </g>
  );
}

export function Hardware({ shape }: { shape: Shape }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 108" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M4 71 60 43 116 71 60 100Z" fill="currentColor" opacity=".19" />
      <Layer y={0} />
      {shape === "stack" && <><Layer y={-17}/><Layer y={-34}/><path d="M36 27 60 15 84 27 60 39Z" fill="currentColor" opacity=".6"/></>}
      {shape === "screen" && <>
        <path d="M50 52v9l-10 5 24 11 14-7-10-5V53" fill="#23345d"/>
        <path d="M22 8 30 4 99 31V68L91 73 22 46Z" fill="currentColor" fillOpacity=".45"/>
        <path d="M22 8 91 35V73L22 46Z" fill="#0b1630"/>
        <path d="m31 22 8 10-8 4m15 6 12 5" strokeWidth="3" strokeLinecap="round"/>
        <path d="m60 35 22 9m-17 1 17 7m-12 2 12 5" opacity=".65"/>
      </>}
      {shape === "disk" && [47,31,15].map(y => (
        <g key={y} transform={`translate(60 ${y+6})`}>
          <path d="M-31 0v13a31 12 0 0 0 62 0V0" fill="#172747"/>
          <path d="M6 12v13l14-3V9" fill="currentColor" opacity=".3"/>
          <ellipse rx="31" ry="12" fill="#172747"/>
          <ellipse rx="31" ry="12" fill="currentColor" opacity=".45"/>
          <circle cx="-16" cy="16" r="1.6" fill="currentColor"/>
        </g>
      ))}
      {(shape === "core" || shape === "cube") && <>
        <path d="M25 22 60 5 95 22V58L60 76 25 58Z" fill="#151d44"/>
        <path d="M25 22 60 5 95 22 60 40Z" fill="currentColor" fillOpacity=".65"/>
        <path d="M60 40V76L95 58V22Z" fill="currentColor" fillOpacity=".32"/>
        <path d="M25 22V58L60 76V40Z" fill="currentColor" fillOpacity=".14"/>
        {shape === "core" ? <g transform="matrix(1 .5 0 1 30 28)" color="white" stroke="none"><NineMark title="" width="25" height="33"/></g> :
          <path d="m42 14 36 17v12l-8 4V35L34 18Z" fill="currentColor"/>}
        <path d="m68 65 19-10" strokeWidth="2"/>
      </>}
      {(shape === "check" || shape === "route") && <>
        <path d="M60 4 93 20V54L60 71 27 54V20Z" fill="#112444" strokeWidth="2"/>
        <path d="M60 4 93 20V54L60 71 27 54V20Z" fill="currentColor" opacity=".18"/>
        <path d={shape === "check" ? "m44 36 11 12 21-23" : "M43 38h9l14-12h11m-7-7 7 7-7 7M52 38l14 12h11m-7-7 7 7-7 7"} strokeWidth="4" strokeLinecap="round"/>
      </>}
    </svg>
  );
}
