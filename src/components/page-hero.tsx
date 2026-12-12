import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  lede,
  children,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-rail">
      <div className="blueprint absolute inset-0 [mask-image:linear-gradient(180deg,black,transparent)]" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 right-0 h-[420px] w-[720px] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side at 30% 50%, var(--glow-blue), transparent), radial-gradient(closest-side at 70% 50%, var(--glow-green), transparent)",
        }}
      />
      <svg className="page-routes" viewBox="0 0 500 260" aria-hidden fill="none">
        {Array.from({ length: 11 }, (_, i) => {
          const y = 28 + i * 20;
          const d = `M0 ${y} H${78 + i * 6} C205 ${y} 230 ${260 - y} 345 ${260 - y} H500`;
          return <g key={i} stroke={i < 5 ? "var(--blue)" : "var(--green)"}>
            <path d={d} opacity=".35" />
            <path d={d} className="pulse-route" pathLength="100" strokeDasharray="8 92" strokeWidth="2" style={{ animationDelay: `-${i * .5}s` }} />
          </g>;
        })}
      </svg>
      <div className="site-container page-hero-content relative">
        {kicker && <div className="rise mb-5 text-sm text-muted">{kicker}</div>}
        <h1 className="display text-[clamp(2.75rem,7.5vw,6.25rem)]">
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.08em]">
            <span className="rise-line block">{title}</span>
          </span>
        </h1>
        {lede && (
          <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted" style={{ animationDelay: "150ms" }}>
            {lede}
          </p>
        )}
        {children && (
          <div className="rise mt-8" style={{ animationDelay: "250ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

const codeClass = "rounded-md border border-rail bg-bg-2 px-1.5 py-0.5 font-mono text-[0.85em] text-ink";

/**
 * Renders `inline code` spans inside plain prose strings. Environment
 * variables (NINEDEPLOY_AGENT=1, DOCKER_GID…) are set as code too, since the
 * imported docs mostly leave them bare.
 */
export function Prose({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\b[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+(?:=[\w:,.-]+)?\b)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") ? (
          <code key={i} className={codeClass}>
            {p.slice(1, -1)}
          </code>
        ) : i % 2 === 1 ? (
          <code key={i} className={codeClass}>
            {p}
          </code>
        ) : (
          p
        ),
      )}
    </>
  );
}

/** Lets a long shell command wrap after slashes and before pipes instead of mid-word. */
export function BreakableCommand({ command }: { command: string }) {
  const parts = command.split(/(?<=\/)|(?= \| )/);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <wbr />}
        </span>
      ))}
    </>
  );
}
