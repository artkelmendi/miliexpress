import Link from "next/link";
import { Logo } from "@/components/Logo";
import { getLatest } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";

export default function NotFound() {
  const latest = getLatest(3);
  return (
    <div className="mx-auto max-w-wrap px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-display text-7xl font-black text-brand sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">
          Faqja nuk u gjet
        </h1>
        <p className="mt-3 font-serif text-lg text-ink-soft">
          Lajmi që po kërkoni mund të jetë zhvendosur ose nuk ekziston më.
          Kthehuni te ballina për lajmet më të fundit.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-sans text-sm font-bold uppercase tracking-wide text-paper transition-colors hover:bg-brand"
        >
          Kthehu te ballina
        </Link>
        <div className="mt-10 flex justify-center">
          <Logo size="sm" />
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-10">
        <h2 className="mb-6 text-center font-sans text-sm font-bold uppercase tracking-kicker text-ink-muted">
          Lajmet më të fundit
        </h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {latest.map((a) => (
            <ArticleCard key={a.id} article={a} variant="standard" />
          ))}
        </div>
      </div>
    </div>
  );
}
