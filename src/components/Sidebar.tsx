import Link from "next/link";
import { getMostRead, getOpinionPieces } from "@/data/articles";
import { RankedItem } from "./ArticleCard";
import { initials } from "@/lib/utils";

export function WidgetHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-2 border-b-2 border-ink pb-2 font-sans text-sm font-bold uppercase tracking-kicker text-ink">
      <span aria-hidden className="inline-block h-3 w-1 bg-brand" />
      {children}
    </h3>
  );
}

/** "Më të lexuarat" ranked list. */
export function MostRead() {
  const items = getMostRead(5);
  return (
    <section aria-labelledby="most-read">
      <WidgetHeading>
        <span id="most-read">Më të lexuarat</span>
      </WidgetHeading>
      <div className="space-y-4">
        {items.map((a, i) => (
          <RankedItem key={a.id} article={a} rank={i + 1} />
        ))}
      </div>
    </section>
  );
}

/** Opinion teasers with author avatars. */
export function OpinionRail() {
  const items = getOpinionPieces(2);
  return (
    <section aria-labelledby="opinion-rail">
      <WidgetHeading>
        <span id="opinion-rail">Opinion</span>
      </WidgetHeading>
      <div className="space-y-5">
        {items.map((a) => (
          <article key={a.id} className="group">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-sans text-xs font-bold text-paper">
                {initials(a.author)}
              </span>
              <span className="font-sans text-xs font-semibold text-ink-soft">
                {a.author}
              </span>
            </div>
            <h4 className="mt-2">
              <Link
                href={`/lajm/${a.slug}`}
                className="font-display text-base font-bold italic leading-snug text-ink transition-colors hover:text-brand"
              >
                {a.title}
              </Link>
            </h4>
          </article>
        ))}
      </div>
    </section>
  );
}
