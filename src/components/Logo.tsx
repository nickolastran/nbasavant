/**
 * The mark, "Hot Zones": a basketball whose seams split it into zones shaded
 * on the site's cold-to-hot scale, like a shot chart. Wedges, not a clip path,
 * so many copies on one page need no ids. `line` is the seams' colour: the
 * page's ink by default, so the ball keeps its outline in either theme; pass
 * the reversed colour when the mark sits on an ink panel.
 * src/app/icon.svg is the same drawing in the light palette.
 * The wordmark sets NBA and Savant in the same heavy caps with a light double
 * slash between.
 */
export function LogoMark({ size = 24, line = 'var(--ink)' }: { size?: number; line?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className="shrink-0">
      <path d="M12 12H2A10 10 0 0 1 12 2Z" fill="var(--div-2)" />
      <path d="M12 12V2A10 10 0 0 1 22 12Z" fill="var(--hot)" />
      <path d="M12 12H22A10 10 0 0 1 12 22Z" fill="var(--div-4)" />
      <path d="M12 12V22A10 10 0 0 1 2 12Z" fill="var(--cold)" />
      <g fill="none" stroke={line} strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2v20M2 12h20M5.3 4.6c3.6 3.2 3.6 11.6 0 14.8M18.7 4.6c-3.6 3.2-3.6 11.6 0 14.8" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = 'text-lg' }: { className?: string }) {
  return (
    <span className={`flex items-baseline font-extrabold uppercase tracking-tight ${className}`} style={{ color: 'var(--ink)' }}>
      NBA
      <span className="px-[1px] font-light" style={{ color: 'var(--ink-3)' }}>
        {'//'}
      </span>
      Savant
    </span>
  );
}
