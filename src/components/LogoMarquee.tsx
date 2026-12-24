import { tools } from "@/lib/tool-logos";

/** "Platforms we build on": an endless, quiet logo bar. Monochrome until hovered; pauses on hover. */
export default function LogoMarquee({ className = "" }: { className?: string }) {
  const row = (copy: number) => (
    <ul className="flex shrink-0 items-center gap-[clamp(28px,3.2vw,52px)] pr-[clamp(28px,3.2vw,52px)]" aria-hidden={copy > 0 || undefined}>
      {tools.map((t) => (
        <li key={t.name + copy} className="group/logo flex shrink-0 items-center gap-2 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] text-ink/45 transition-colors duration-300 hover:text-ink">
          {t.path && (
            <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current transition-colors duration-300" style={{ ["--brand" as string]: t.hex ?? "currentColor" }} aria-hidden>
              <path d={t.path} className="group-hover/logo:fill-[var(--brand)]" />
            </svg>
          )}
          {t.name}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <p className="m-0 hidden shrink-0 border-r border-ink/10 pr-6 font-mono text-[10.5px] uppercase leading-tight tracking-[0.14em] text-ink/45 md:block">
        Platforms<br />we build on
      </p>
      <div className="marquee-mask group/marquee relative min-w-0 flex-1 overflow-hidden" aria-label={`Platforms we work with: ${tools.map((t) => t.name).join(", ")}`} role="region">
        <div className="marquee-track flex w-max group-hover/marquee:[animation-play-state:paused]">
          {row(0)}
          {row(1)}
        </div>
      </div>
    </div>
  );
}
