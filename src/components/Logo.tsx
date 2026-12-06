import { siteConfig } from "@/config/siteConfig";

/**
 * Klynstar "K" monogram — flat, print-ready (solid fills, no gradients).
 *   stem       → window squeegee: vertical handle, blade = top bar, rubber edge above
 *   upper arm  → mop: handle + collar + straight-cut strands
 *   lower leg  → broom: handle + ferrule + angled bristle block with cut lines
 * 64×64 grid. `tile` = paper mark on forest square; `plain` = forest mark, transparent.
 */
export function KMark({ variant = "tile", className = "h-11 w-11", title }: { variant?: "tile" | "plain"; className?: string; title?: string }) {
  const tile = variant === "tile";
  const ink = tile ? "#FFFFFF" : "#263021"; // main strokes
  const accent = tile ? "#C8D3A8" : "#5B6B3F"; // rubber edge, collar, ferrule
  const cut = tile ? "#263021" : "#FFFFFF"; // knock-out lines
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} shapeRendering="geometricPrecision">
      {tile && <rect width="64" height="64" rx="10" fill="#263021" />}
      <g transform={tile ? "translate(4.2 3.6) scale(.875)" : undefined}>
        {/* squeegee */}
        <rect x="7" y="4" width="25" height="2.4" fill={accent} />
        <rect x="6" y="7.4" width="27" height="5.6" rx=".8" fill={ink} />
        <rect x="15.5" y="13" width="8" height="46" rx="1" fill={ink} />
        <rect x="15.5" y="49" width="8" height="1.2" fill={cut} />
        <rect x="15.5" y="52.4" width="8" height="1.2" fill={cut} />

        {/* mop — upper arm */}
        <g transform="translate(23.5 33.5) rotate(-45)">
          <rect x="-1" y="-2.7" width="24" height="5.4" fill={ink} />
          <rect x="22" y="-4.6" width="4" height="9.2" fill={accent} />
          <path d="M26 -4.6 H39 L37.2 -2.9 L39 -1.2 L37.2 .5 L39 2.2 L37.2 3.9 L39 4.6 H26 Z" fill={ink} />
          <path d="M28 -2.3 H36 M28 0 H36 M28 2.3 H36" stroke={cut} strokeWidth=".9" />
        </g>

        {/* broom — lower leg */}
        <g transform="translate(23.5 33.5) rotate(45)">
          <rect x="-1" y="-2.7" width="22" height="5.4" fill={ink} />
          <rect x="20" y="-4.4" width="4" height="8.8" fill={accent} />
          <path d="M24 -4.4 L38 -8.6 V8.6 L24 4.4 Z" fill={ink} />
          <path d="M27 -4.2 L38 -6.3 M27 -1.4 L38 -2.1 M27 1.4 L38 2.1 M27 4.2 L38 6.3" stroke={cut} strokeWidth=".9" />
        </g>
      </g>
    </svg>
  );
}

export const LogoMark = KMark;

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`inline-flex rounded-[8px] ${light ? "ring-1 ring-white/30" : ""}`}><KMark className="h-11 w-11" /></span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[23px] font-semibold tracking-[-0.035em] ${light ? "text-white" : "text-ink"}`}>Klynstar</span>
        <span className={`mt-1 text-[9.5px] font-bold tracking-[0.34em] ${light ? "text-tan" : "text-moss"}`}>MARKETING</span>
      </span>
      <span className="sr-only">{siteConfig.name}</span>
    </span>
  );
}
