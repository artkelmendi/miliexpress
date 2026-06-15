import Link from "next/link";
import { Ticker } from "@/components/Ticker";
import { ArticleCard, Kicker } from "@/components/ArticleCard";
import { SectionHeader } from "@/components/SectionHeader";
import { MostRead, OpinionRail } from "@/components/Sidebar";
import { Newsletter } from "@/components/Newsletter";
import { Ad } from "@/components/Ad";
import {
  articles,
  getArticlesByCategory,
  getLeadArticle,
  getOpinionPieces,
  type Article,
} from "@/data/articles";
import type { CategorySlug } from "@/data/categories";
import { categoryMap } from "@/data/categories";
import { initials, readingTimeLabel } from "@/lib/utils";

const lead = getLeadArticle();
const subs = articles.filter((a) => a.prominence === "sub").slice(0, 3);
const usedTop = new Set([lead.id, ...subs.map((s) => s.id)]);

function pick(category: CategorySlug, count: number): Article[] {
  return getArticlesByCategory(category)
    .filter((a) => !usedTop.has(a.id))
    .slice(0, count);
}

export default function HomePage() {
  const editorial = getOpinionPieces(1)[0];

  const politike = pick("politike", 3);
  const ekonomi = pick("ekonomi", 3);
  const sport = pick("sport", 3);
  const bote = pick("bote", 3);
  const teknologji = pick("teknologji", 3);
  const kulture = pick("kulture", 3);

  return (
    <>
      <Ticker />

      <div className="mx-auto max-w-wrap px-4 sm:px-6">
        {/* ---- TOP LEADERBOARD ---------------------------------------- */}
        <div className="pt-5">
          <Ad format="leaderboard" />
        </div>

        {/* ---- HERO ---------------------------------------------------- */}
        <section className="grid gap-8 py-8 lg:grid-cols-12 lg:gap-10 lg:py-8">
          <div className="lg:col-span-8">
            <ArticleCard article={lead} variant="lead" priority />
          </div>

          <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
            <h2 className="mb-5 flex items-center gap-2 border-b-2 border-ink pb-2 font-sans text-sm font-bold uppercase tracking-kicker text-ink">
              <span aria-hidden className="inline-block h-3 w-1 bg-brand" />
              Kryesoret e ditës
            </h2>
            <div className="space-y-5">
              {subs.map((a, i) => (
                <div
                  key={a.id}
                  className="border-b border-line pb-5 last:border-0 last:pb-0"
                >
                  <ArticleCard article={a} variant="compact" priority={i === 0} />
                </div>
              ))}
            </div>

            {/* Editorial teaser */}
            <div className="mt-6 rounded-xl bg-ink p-6 text-paper">
              <p className="font-sans text-xs font-bold uppercase tracking-kicker text-brand-soft">
                Editorial i ditës
              </p>
              <Link href={`/lajm/${editorial.slug}`} className="group">
                <h3 className="mt-3 font-display text-xl font-bold italic leading-snug text-paper transition-colors group-hover:text-brand-soft">
                  {editorial.title}
                </h3>
              </Link>
              <div className="mt-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper/15 font-sans text-xs font-bold text-paper">
                  {initials(editorial.author)}
                </span>
                <div className="leading-tight">
                  <p className="font-sans text-xs font-semibold text-paper">
                    {editorial.author}
                  </p>
                  <p className="font-sans text-[0.7rem] text-paper/60">
                    {editorial.authorRole}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* ---- MAIN + SIDEBAR ----------------------------------------- */}
        <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            {/* Politikë — feature + two standard */}
            <CategoryBlock title="Politikë" slug="politike" items={politike} feature />

            {/* Ekonomi — three standard */}
            <CategoryBlock title="Ekonomi" slug="ekonomi" items={ekonomi} />

            {/* In-feed ad */}
            <Ad format="infeed" />

            {/* Editorial highlight band */}
            <EditorialBand article={editorial} />

            {/* Botë — three standard */}
            <CategoryBlock title="Botë" slug="bote" items={bote} />
          </div>

          <aside className="space-y-10 lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-20">
              <Ad format="rectangle" />
              <MostRead />
              <OpinionRail />
              <Ad format="halfpage" />
            </div>
          </aside>
        </div>

        {/* ---- SPORT (full-width band) -------------------------------- */}
        <section className="mt-16 rounded-2xl bg-paper-sunken px-5 py-10 sm:px-8">
          <SectionHeader title="Sport" href="/kategoria/sport" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sport.map((a, i) => (
              <ArticleCard key={a.id} article={a} variant={i === 0 ? "feature" : "standard"} />
            ))}
          </div>
        </section>

        {/* ---- BILLBOARD ---------------------------------------------- */}
        <div className="mt-16">
          <Ad format="billboard" />
        </div>

        {/* ---- TECH + CULTURE (two mini-sections) --------------------- */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <MiniSection title="Teknologji" slug="teknologji" items={teknologji} />
          <MiniSection title="Kulturë" slug="kulture" items={kulture} />
        </div>

        {/* ---- NEWSLETTER --------------------------------------------- */}
        <div className="mt-16">
          <Newsletter variant="panel" />
        </div>
      </div>
    </>
  );
}

/* ---- Local building blocks --------------------------------------------- */

function CategoryBlock({
  title,
  slug,
  items,
  feature = false,
}: {
  title: string;
  slug: CategorySlug;
  items: Article[];
  feature?: boolean;
}) {
  if (items.length === 0) return null;
  const [first, ...rest] = items;

  return (
    <section>
      <SectionHeader title={title} href={`/kategoria/${slug}`} />
      {feature ? (
        <div className="space-y-8">
          <ArticleCard article={first} variant="feature" />
          {rest.length > 0 && (
            <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              {rest.map((a) => (
                <ArticleCard key={a.id} article={a} variant="standard" />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a.id} article={a} variant="standard" />
          ))}
        </div>
      )}
    </section>
  );
}

function MiniSection({
  title,
  slug,
  items,
}: {
  title: string;
  slug: CategorySlug;
  items: Article[];
}) {
  if (items.length === 0) return null;
  const [first, ...rest] = items;
  return (
    <section>
      <SectionHeader title={title} href={`/kategoria/${slug}`} />
      <ArticleCard article={first} variant="feature" />
      <div className="mt-6 space-y-5 border-t border-line pt-6">
        {rest.map((a) => (
          <ArticleCard key={a.id} article={a} variant="compact" />
        ))}
      </div>
    </section>
  );
}

function EditorialBand({ article }: { article: Article }) {
  const cat = categoryMap[article.category];
  return (
    <section className="overflow-hidden rounded-2xl bg-ink text-paper">
      <div className="grid items-center gap-6 p-7 sm:grid-cols-[1fr_auto] sm:p-10">
        <div>
          <div className="flex items-center gap-2">
            <span aria-hidden className="inline-block h-3 w-1 bg-brand" />
            <Kicker article={article} className="text-brand-soft" />
            <span className="font-sans text-xs text-paper/50">
              · {cat.tagline}
            </span>
          </div>
          <h2 className="mt-3 max-w-2xl font-display text-2xl font-black italic leading-tight tracking-tight text-paper sm:text-4xl">
            <Link href={`/lajm/${article.slug}`} className="transition-colors hover:text-brand-soft">
              {article.title}
            </Link>
          </h2>
          <p className="mt-4 max-w-xl font-serif text-base leading-relaxed text-paper/70">
            {article.dek}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/15 font-sans text-sm font-bold text-paper">
              {initials(article.author)}
            </span>
            <div className="leading-tight">
              <p className="font-sans text-sm font-semibold text-paper">
                {article.author}
              </p>
              <p className="font-sans text-xs text-paper/60">
                {article.authorRole} · {readingTimeLabel(article)}
              </p>
            </div>
          </div>
        </div>
        <Link
          href={`/lajm/${article.slug}`}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand px-6 py-3 font-sans text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-dark sm:self-auto"
        >
          Lexo editorialin
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
