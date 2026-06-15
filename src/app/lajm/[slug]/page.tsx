import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  articles,
  getArticleBySlug,
  getRelated,
  plainText,
  type Block,
} from "@/data/articles";
import { categoryMap } from "@/data/categories";
import { Cover } from "@/components/Cover";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeader } from "@/components/SectionHeader";
import { ShareBar } from "@/components/ShareBar";
import { MostRead } from "@/components/Sidebar";
import { Ad } from "@/components/Ad";
import {
  formatLongDate,
  initials,
  readingTimeLabel,
} from "@/lib/utils";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Lajmi nuk u gjet" };
  const desc = article.dek || plainText(article.body).slice(0, 160);
  return {
    title: article.title,
    description: desc,
    openGraph: {
      title: article.title,
      description: desc,
      type: "article",
      authors: [article.author],
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const cat = categoryMap[article.category];
  const related = getRelated(article, 3);

  return (
    <div className="mx-auto max-w-wrap px-4 pb-8 pt-6 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Shtegu" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 font-sans text-xs text-ink-muted">
          <li>
            <Link href="/" className="transition-colors hover:text-brand">
              Kreu
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/kategoria/${cat.slug}`}
              className="font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              {cat.name}
            </Link>
          </li>
        </ol>
      </nav>

      {/* Top leaderboard */}
      <div className="mb-8">
        <Ad format="leaderboard" />
      </div>

      <article>
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <Link
            href={`/kategoria/${cat.slug}`}
            className="font-sans text-xs font-bold uppercase tracking-kicker text-brand transition-colors hover:text-brand-dark"
          >
            {cat.name}
          </Link>
          <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 font-serif text-xl leading-relaxed text-ink-soft">
            {article.dek}
          </p>

          {/* Byline */}
          <div className="mt-7 flex flex-col items-center justify-between gap-4 border-y border-line py-4 sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-sans text-sm font-bold text-paper">
                {initials(article.author)}
              </span>
              <div className="leading-tight">
                <p className="font-sans text-sm font-bold text-ink">
                  {article.author}
                </p>
                <p className="font-sans text-xs text-ink-muted">
                  {article.authorRole}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-0.5 sm:items-end">
              <p className="font-sans text-xs text-ink-muted">
                {formatLongDate(article.date)} · {article.location}
              </p>
              <p className="font-sans text-xs font-medium text-ink-soft">
                {readingTimeLabel(article)}
              </p>
            </div>
          </div>
        </header>

        {/* Hero image */}
        <figure className="mx-auto mt-8 max-w-4xl">
          <Cover
            seed={article.imageSeed}
            alt={article.imageAlt}
            width={1280}
            height={720}
            priority
          />
          <figcaption className="mt-3 flex items-start gap-2 font-sans text-xs text-ink-muted">
            <span aria-hidden className="mt-0.5 inline-block h-3 w-0.5 shrink-0 bg-brand" />
            <span>
              {article.imageAlt}.{" "}
              <span className="text-ink-faint">Foto: MILIEXPRESS / Ilustrim</span>
            </span>
          </figcaption>
        </figure>

        {/* Body + share */}
        <div className="mx-auto mt-10 max-w-prose">
          <div className="mb-8 flex items-center justify-between border-b border-line pb-5">
            <ShareBar title={article.title} />
          </div>

          <div className="article-prose">
            {article.body.map((block, i) => (
              <Fragment key={i}>
                <BlockView block={block} />
                {i === 2 && article.body.length > 4 && (
                  <Ad format="rectangle" className="my-9" />
                )}
              </Fragment>
            ))}
          </div>

          {/* Tags */}
          <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-paper-raised px-3 py-1.5 font-sans text-xs font-medium text-ink-soft"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author bio */}
          <div className="mt-8 flex items-start gap-4 rounded-2xl bg-paper-sunken p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink font-sans text-lg font-bold text-paper">
              {initials(article.author)}
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">
                {article.author}
              </p>
              <p className="font-sans text-xs font-medium uppercase tracking-wide text-brand">
                {article.authorRole}
              </p>
              <p className="mt-2 font-serif text-sm leading-relaxed text-ink-soft">
                Gazetar/e i/e MILIEXPRESS-it. Shkruan për ngjarjet që formësojnë jetën
                publike, me përkushtim ndaj saktësisë dhe kontekstit.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <ShareBar title={article.title} />
          </div>
        </div>
      </article>

      {/* Related + most read */}
      <div className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionHeader title="Lexo më shumë" href={`/kategoria/${cat.slug}`} />
          <div className="grid gap-8 sm:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} variant="standard" />
            ))}
          </div>
        </div>
        <aside className="space-y-10 lg:col-span-4">
          <Ad format="rectangle" />
          <MostRead />
        </aside>
      </div>
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "h2") return <h2>{block.text}</h2>;
  if (block.type === "quote") {
    return (
      <blockquote>
        <p>“{block.text}”</p>
        {block.cite && <cite>{block.cite}</cite>}
      </blockquote>
    );
  }
  return <p>{block.text}</p>;
}
