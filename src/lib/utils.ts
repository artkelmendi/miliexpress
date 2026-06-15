import type { Article, Block } from "@/data/articles";
import { plainText } from "@/data/articles";

const MONTHS_SQ = [
  "janar",
  "shkurt",
  "mars",
  "prill",
  "maj",
  "qershor",
  "korrik",
  "gusht",
  "shtator",
  "tetor",
  "nëntor",
  "dhjetor",
];

const WEEKDAYS_SQ = [
  "E diel",
  "E hënë",
  "E martë",
  "E mërkurë",
  "E enjte",
  "E premte",
  "E shtunë",
];

/** "14 qershor 2026" */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS_SQ[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "E hënë, 15 qershor 2026" — used for the masthead dateline */
export function formatLongDate(iso: string): string {
  const d = new Date(iso);
  return `${WEEKDAYS_SQ[d.getUTCDay()]}, ${formatDate(iso)}`;
}

/** "14 qershor, 16:30" */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${d.getUTCDate()} ${MONTHS_SQ[d.getUTCMonth()]}, ${hh}:${mm}`;
}

/** Relative-ish label in Albanian, e.g. "Sot", "Dje", or the date. */
export function relativeLabel(iso: string, now = new Date()): string {
  const d = new Date(iso);
  const days = Math.floor(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) -
      Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())) /
      86_400_000,
  );
  if (days <= 0) return "Sot";
  if (days === 1) return "Dje";
  if (days < 7) return `${days} ditë më parë`;
  return formatDate(iso);
}

/** Reading time in minutes, based on ~200 wpm for Albanian prose. */
export function readingTime(body: Block[]): number {
  const words = plainText(body).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function readingTimeLabel(article: Article): string {
  return `${readingTime(article.body)} min lexim`;
}

/**
 * Deterministic, dependency-free cover image URL.
 * Picsum is reliable for a static demo; the <Cover> component adds a
 * graceful gradient fallback if the network image ever fails to load.
 */
export function coverUrl(
  seed: string,
  width: number,
  height: number,
  opts: { grayscale?: boolean } = {},
): string {
  const base = `https://picsum.photos/seed/${encodeURIComponent(
    seed,
  )}/${width}/${height}`;
  return opts.grayscale ? `${base}?grayscale` : base;
}

/** Stable author initials for the byline avatar. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
