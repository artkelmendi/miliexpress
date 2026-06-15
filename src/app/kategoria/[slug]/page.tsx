import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategory } from "@/data/categories";
import { getArticlesByCategory } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { MostRead, OpinionRail } from "@/components/Sidebar";
import { Newsletter } from "@/components/Newsletter";
import { Ad } from "@/components/Ad";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "Rubrika nuk u gjet" };
  return {
    title: cat.name,
    description: `${cat.name} — ${cat.tagline} Lajmet më të fundit nga MILIEXPRESS.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const items = getArticlesByCategory(cat.slug);
  const [lead, ...rest] = items;
  const showOpinion = cat.slug !== "opinion";

  return (
    <div className="mx-auto max-w-wrap px-4 pb-8 pt-6 sm:px-6">
      {/* Top leaderboard */}
      <div className="mb-8">
        <Ad format="leaderboard" />
      </div>

      {/* Category masthead */}
      <header className="mb-10 border-b-4 border-ink pb-6">
        <div className="flex items-center gap-2">
          <span aria-hidden className="inline-block h-5 w-1.5 bg-brand" />
          <span className="font-sans text-xs font-bold uppercase tracking-kicker text-brand">
            Rubrika
          </span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-black tracking-tight text-ink sm:text-6xl">
          {cat.name}
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-lg text-ink-soft">
          {cat.tagline}
        </p>
        <p className="mt-2 font-sans text-xs font-medium uppercase tracking-wide text-ink-muted">
          {items.length} artikuj
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {lead && <ArticleCard article={lead} variant="lead" priority />}

          {rest.length > 0 && (
            <div className="mt-10 grid gap-8 border-t border-line pt-10 sm:grid-cols-2">
              {rest.map((a) => (
                <ArticleCard key={a.id} article={a} variant="standard" />
              ))}
            </div>
          )}

          {items.length === 0 && (
            <p className="py-16 text-center font-serif text-lg text-ink-muted">
              Ende nuk ka artikuj në këtë rubrikë.
            </p>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-20">
            <Ad format="rectangle" />
            <MostRead />
            {showOpinion && <OpinionRail />}
            <Ad format="halfpage" />
          </div>
        </aside>
      </div>

      <div className="mt-16">
        <Newsletter variant="inline" />
      </div>
    </div>
  );
}
