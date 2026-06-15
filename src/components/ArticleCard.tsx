import Link from "next/link";
import type { Article } from "@/data/articles";
import { categoryMap } from "@/data/categories";
import { Cover } from "./Cover";
import { cx, formatDate, readingTimeLabel, relativeLabel } from "@/lib/utils";

type Variant = "lead" | "feature" | "standard" | "compact" | "text";

export function Kicker({
  article,
  className,
}: {
  article: Article;
  className?: string;
}) {
  const cat = categoryMap[article.category];
  return (
    <Link
      href={`/kategoria/${cat.slug}`}
      className={cx(
        "inline-block font-sans text-xs font-bold uppercase tracking-kicker text-brand transition-colors hover:text-brand-dark",
        className,
      )}
    >
      {cat.name}
    </Link>
  );
}

function Meta({
  article,
  showReadTime = true,
  className,
}: {
  article: Article;
  showReadTime?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs text-ink-muted",
        className,
      )}
    >
      <span className="font-medium text-ink-soft">{article.author}</span>
      <span aria-hidden className="text-line-strong">
        •
      </span>
      <time dateTime={article.date}>{relativeLabel(article.date)}</time>
      {showReadTime && (
        <>
          <span aria-hidden className="text-line-strong">
            •
          </span>
          <span>{readingTimeLabel(article)}</span>
        </>
      )}
    </div>
  );
}

export function ArticleCard({
  article,
  variant = "standard",
  priority = false,
  className,
}: {
  article: Article;
  variant?: Variant;
  priority?: boolean;
  className?: string;
}) {
  const href = `/lajm/${article.slug}`;

  // ---- LEAD: the front-page hero -----------------------------------------
  if (variant === "lead") {
    return (
      <article className={cx("group flex flex-col", className)}>
        <Link href={href} className="block overflow-hidden rounded-xl" aria-label={article.title}>
          <Cover
            seed={article.imageSeed}
            alt={article.imageAlt}
            width={1280}
            height={760}
            priority={priority}
            rounded={false}
            imgClassName="group-hover:scale-[1.03]"
          />
        </Link>
        <div className="mt-5">
          <Kicker article={article} />
          <h2 className="mt-2">
            <Link
              href={href}
              className="font-display text-3xl font-black leading-[1.05] tracking-tight text-ink transition-colors hover:text-brand sm:text-4xl md:text-5xl"
            >
              {article.title}
            </Link>
          </h2>
          <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">
            {article.dek}
          </p>
          <Meta article={article} className="mt-4" />
        </div>
      </article>
    );
  }

  // ---- FEATURE: large secondary card -------------------------------------
  if (variant === "feature") {
    return (
      <article className={cx("group flex flex-col", className)}>
        <Link href={href} className="block overflow-hidden rounded-lg" aria-label={article.title}>
          <Cover
            seed={article.imageSeed}
            alt={article.imageAlt}
            width={800}
            height={520}
            priority={priority}
            rounded={false}
            imgClassName="group-hover:scale-[1.04]"
          />
        </Link>
        <div className="mt-4">
          <Kicker article={article} />
          <h3 className="mt-1.5">
            <Link
              href={href}
              className="font-display text-xl font-bold leading-snug tracking-tight text-ink transition-colors hover:text-brand sm:text-2xl"
            >
              {article.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-3 font-serif text-base leading-relaxed text-ink-soft">
            {article.dek}
          </p>
          <Meta article={article} showReadTime={false} className="mt-3" />
        </div>
      </article>
    );
  }

  // ---- COMPACT: thumbnail + headline (sidebars, dense rows) ---------------
  if (variant === "compact") {
    return (
      <article className={cx("group flex gap-4", className)}>
        <Link
          href={href}
          className="block w-24 shrink-0 overflow-hidden rounded-md sm:w-28"
          aria-label={article.title}
          tabIndex={-1}
        >
          <Cover
            seed={article.imageSeed}
            alt={article.imageAlt}
            width={240}
            height={200}
            rounded={false}
            imgClassName="group-hover:scale-[1.05]"
          />
        </Link>
        <div className="min-w-0">
          <Kicker article={article} className="text-[0.65rem]" />
          <h4 className="mt-0.5">
            <Link
              href={href}
              className="font-display text-base font-bold leading-snug tracking-tight text-ink transition-colors hover:text-brand"
            >
              {article.title}
            </Link>
          </h4>
          <Meta article={article} showReadTime={false} className="mt-1.5" />
        </div>
      </article>
    );
  }

  // ---- TEXT: headline-only (lists, "more news") --------------------------
  if (variant === "text") {
    return (
      <article className={cx("group", className)}>
        <Kicker article={article} className="text-[0.65rem]" />
        <h4 className="mt-1">
          <Link
            href={href}
            className="font-display text-lg font-bold leading-snug tracking-tight text-ink transition-colors hover:text-brand"
          >
            {article.title}
          </Link>
        </h4>
        <Meta article={article} showReadTime={false} className="mt-1.5" />
      </article>
    );
  }

  // ---- STANDARD: default card --------------------------------------------
  return (
    <article className={cx("group flex flex-col", className)}>
      <Link href={href} className="block overflow-hidden rounded-lg" aria-label={article.title}>
        <Cover
          seed={article.imageSeed}
          alt={article.imageAlt}
          width={640}
          height={420}
          priority={priority}
          rounded={false}
          imgClassName="group-hover:scale-[1.04]"
        />
      </Link>
      <div className="mt-3.5">
        <Kicker article={article} />
        <h3 className="mt-1.5">
          <Link
            href={href}
            className="font-display text-lg font-bold leading-snug tracking-tight text-ink transition-colors hover:text-brand"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 font-serif text-sm leading-relaxed text-ink-soft">
          {article.dek}
        </p>
        <Meta article={article} showReadTime={false} className="mt-3" />
      </div>
    </article>
  );
}

/** Numbered ranking row used by the "Më të lexuarat" widget. */
export function RankedItem({
  article,
  rank,
}: {
  article: Article;
  rank: number;
}) {
  return (
    <article className="group flex gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
      <span className="font-display text-3xl font-black leading-none text-line-strong transition-colors group-hover:text-brand">
        {rank}
      </span>
      <div className="min-w-0">
        <h4>
          <Link
            href={`/lajm/${article.slug}`}
            className="font-display text-base font-bold leading-snug tracking-tight text-ink transition-colors hover:text-brand"
          >
            {article.title}
          </Link>
        </h4>
        <p className="mt-1 font-sans text-xs text-ink-muted">
          {categoryMap[article.category].name} • {formatDate(article.date)}
        </p>
      </div>
    </article>
  );
}
