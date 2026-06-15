import { cx } from "@/lib/utils";

/**
 * Ad placeholder slots. These are styled, labelled containers ready to be
 * wired to an ad network (Google AdSense / Ad Manager, etc.) — just drop the
 * <ins class="adsbygoogle"> (or equivalent) inside the `data-ad-*` container.
 *
 * Formats follow common IAB sizes so they map 1:1 to real ad units:
 *   leaderboard 728×90 · billboard 970×250 · rectangle 300×250
 *   halfpage 300×600 · infeed (fluid/responsive)
 */
export type AdFormat =
  | "leaderboard"
  | "billboard"
  | "rectangle"
  | "halfpage"
  | "infeed";

const FORMATS: Record<
  AdFormat,
  { box: string; dims: string; slot: string }
> = {
  leaderboard: {
    box: "w-full min-h-[90px] sm:min-h-[100px]",
    dims: "728 × 90",
    slot: "leaderboard",
  },
  billboard: {
    box: "w-full min-h-[180px] sm:min-h-[250px]",
    dims: "970 × 250",
    slot: "billboard",
  },
  rectangle: {
    box: "mx-auto w-full max-w-[336px] min-h-[250px]",
    dims: "300 × 250",
    slot: "rectangle",
  },
  halfpage: {
    box: "mx-auto w-full max-w-[300px] min-h-[420px] sm:min-h-[600px]",
    dims: "300 × 600",
    slot: "halfpage",
  },
  infeed: {
    box: "w-full min-h-[140px] sm:min-h-[160px]",
    dims: "Fluid",
    slot: "infeed",
  },
};

export function Ad({
  format = "rectangle",
  label = "Përmbajtje e sponsorizuar",
  className,
  sticky = false,
}: {
  format?: AdFormat;
  label?: string;
  className?: string;
  sticky?: boolean;
}) {
  const f = FORMATS[format];
  return (
    <div
      aria-label="Reklamë"
      data-ad-slot={f.slot}
      className={cx(sticky && "lg:sticky lg:top-20", className)}
    >
      <p className="mb-1 text-center font-sans text-[0.6rem] font-semibold uppercase tracking-kicker text-ink-faint">
        Reklamë
      </p>
      <div
        className={cx(
          "relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-line-strong bg-paper-sunken text-center",
          f.box,
        )}
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(21,20,15,0.025) 0 10px, transparent 10px 20px)",
        }}
      >
        <AdGlyph className="h-6 w-6 text-line-strong" />
        <span className="mt-2 max-w-[16rem] px-4 font-sans text-xs font-medium text-ink-faint">
          {label}
        </span>
        <span className="mt-1 font-sans text-[0.65rem] text-ink-faint/70">
          {f.dims}
        </span>
      </div>
    </div>
  );
}

function AdGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 15v-4.5a1.5 1.5 0 0 1 3 0V15M7 13h3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 9v6h1.5a2.5 2.5 0 0 0 0-6H14Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
