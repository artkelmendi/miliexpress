import Link from "next/link";
import { getLatest } from "@/data/articles";

/** Scrolling "E FUNDIT" headline strip beneath the masthead. */
export function Ticker() {
  const items = getLatest(7);
  const track = [...items, ...items]; // duplicate for a seamless loop

  return (
    <div className="border-y border-line bg-paper-raised">
      <div className="mx-auto flex max-w-wrap items-stretch">
        <div className="z-10 flex shrink-0 items-center gap-2 bg-brand px-4 py-2.5">
          <span aria-hidden className="h-2 w-2 animate-pulse rounded-full bg-white" />
          <span className="font-sans text-xs font-bold uppercase tracking-kicker text-white">
            E fundit
          </span>
        </div>
        <div className="group relative flex-1 overflow-hidden">
          <div className="flex w-max animate-ticker items-center gap-8 py-2.5 pl-6 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {track.map((a, i) => (
              <Link
                key={`${a.id}-${i}`}
                href={`/lajm/${a.slug}`}
                className="flex shrink-0 items-center gap-3 font-sans text-sm text-ink-soft transition-colors hover:text-brand"
              >
                <span aria-hidden className="h-1 w-1 rounded-full bg-brand" />
                <span className="whitespace-nowrap">{a.title}</span>
              </Link>
            ))}
          </div>
          {/* fade edges */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper-raised to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
