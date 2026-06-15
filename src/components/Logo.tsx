import { cx } from "@/lib/utils";

/**
 * MILIEXPRESS masthead wordmark. Rendered as text (Playfair Display) so it
 * stays crisp and accessible at any size. "MILI" in ink, "EXPRESS" in brand
 * red, with a small "GAZETË E PAVARUR" eyebrow above.
 */
export function Logo({
  className,
  showEyebrow = false,
  size = "lg",
}: {
  className?: string;
  showEyebrow?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-5xl sm:text-6xl md:text-7xl",
  } as const;

  return (
    <span className={cx("inline-flex flex-col items-center", className)}>
      {showEyebrow && (
        <span className="mb-1.5 font-sans text-[0.6rem] font-semibold uppercase tracking-kicker text-ink-muted">
          Gazetë e pavarur
        </span>
      )}
      <span
        className={cx(
          "font-display font-black leading-none tracking-tight text-ink",
          sizes[size],
        )}
      >
        MILI<span className="text-brand">EXPRESS</span>
      </span>
    </span>
  );
}

/** Compact lockup for the sticky header. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "font-display text-2xl font-black tracking-tight text-ink",
        className,
      )}
    >
      MILI<span className="text-brand">EXPRESS</span>
    </span>
  );
}
