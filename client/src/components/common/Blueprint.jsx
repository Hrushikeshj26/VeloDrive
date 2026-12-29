/**
 * Small blueprint drawing primitives shared across the site.
 *
 * Crosshair / CornerMarks draw thin intersecting lines on panel borders so
 * sections feel like measured drawings rather than floating cards.
 */

export function Crosshair({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 block h-3 w-3 ${className}`}
    >
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
    </span>
  );
}

export function CornerMarks({ className = "text-border" }) {
  return (
    <>
      <Crosshair className={`-top-[7px] -left-[7px] ${className}`} />
      <Crosshair className={`-top-[7px] -right-[7px] ${className}`} />
      <Crosshair className={`-bottom-[7px] -left-[7px] ${className}`} />
      <Crosshair className={`-right-[7px] -bottom-[7px] ${className}`} />
    </>
  );
}

export function Eyebrow({ children, as: Tag = "p", className = "", ...rest }) {
  return (
    <Tag
      className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
