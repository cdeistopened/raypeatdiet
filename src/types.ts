export type Category =
  | "breakfast"
  | "desserts"
  | "ice-cream"
  | "mains"
  | "pizza-pasta-bread"
  | "snacks-drinks"
  | "technique"
  | "diet-variants"
  | "directory";

export type Tier = "verbatim" | "community" | "source-index" | "diet-variant" | "directory";

export interface RecipeCard {
  id: string;
  title: string;
  blurb: string;
  category: Category;
  tier: Tier;
  contributor?: string;
  contributorUrl?: string;
  sourceHub?: string;
  sourceUrl?: string;
  parentPage: string;
}

export interface WikiLink {
  label: string;
  slug: string;
  href: string;
}

export interface Article {
  id: string;
  title: string;
  tldr: string;
  category: Category | null;
  tier: Tier;
  body: string;
  wikiLinks: WikiLink[];
}

export interface CategoryMeta {
  label: string;
  accent: "yellow" | "violet" | "teal" | "navy" | "orange" | "red" | "grey";
}
