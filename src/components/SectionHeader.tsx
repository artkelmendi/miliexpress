import Link from "next/link";
import { cx } from "@/lib/utils";

/** Section divider with the category name and an optional "shiko të gjitha" link. */
export function SectionHeader({
  title,
  href,
  className,
  accent = true,
}: {
  title: string;
  href?: string;
  className?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cx(
        "mb-6 flex items-baseline justify-between gap-4 border-b-2 border-ink pb-2",
        className,
      )}
    >
      <h2 className="flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-kicker text-ink">
        {accent && (
          <span aria-hidden className="inline-block h-3 w-1 bg-brand" />
        )}
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-wide text-ink-muted transition-colors hover:text-brand"
        >
          Të gjitha
          <svg
            className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden
          >
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      )}
    </div>
  );
}
