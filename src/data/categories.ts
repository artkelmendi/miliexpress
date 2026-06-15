export type CategorySlug =
  | "politike"
  | "ekonomi"
  | "bote"
  | "sport"
  | "teknologji"
  | "kulture"
  | "opinion";

export interface Category {
  slug: CategorySlug;
  name: string; // Albanian display name
  short: string; // nav label
  tagline: string;
}

export const categories: Category[] = [
  {
    slug: "politike",
    name: "Politikë",
    short: "Politikë",
    tagline: "Vendimet që formësojnë vendin.",
  },
  {
    slug: "ekonomi",
    name: "Ekonomi",
    short: "Ekonomi",
    tagline: "Paraja, tregjet dhe jeta e përditshme.",
  },
  {
    slug: "bote",
    name: "Botë",
    short: "Botë",
    tagline: "Ngjarjet që lëvizin globin.",
  },
  {
    slug: "sport",
    name: "Sport",
    short: "Sport",
    tagline: "Fitoret, humbjet dhe historitë.",
  },
  {
    slug: "teknologji",
    name: "Teknologji",
    short: "Teknologji",
    tagline: "Inovacioni që ndryshon rregullat.",
  },
  {
    slug: "kulture",
    name: "Kulturë",
    short: "Kulturë",
    tagline: "Art, letërsi dhe identitet.",
  },
  {
    slug: "opinion",
    name: "Opinion",
    short: "Opinion",
    tagline: "Zëra, analiza dhe debat.",
  },
];

export const categoryMap: Record<CategorySlug, Category> = categories.reduce(
  (acc, c) => {
    acc[c.slug] = c;
    return acc;
  },
  {} as Record<CategorySlug, Category>,
);

export function getCategory(slug: string): Category | undefined {
  return categoryMap[slug as CategorySlug];
}
