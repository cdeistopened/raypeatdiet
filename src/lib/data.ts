import recipesRaw from "@/data/recipes.json";
import articlesRaw from "@/data/articles.json";
import categoriesRaw from "@/data/categories.json";
import creatorsRaw from "@/data/creators.json";
import type { RecipeCard, Article, CategoryMeta, Category } from "@/types";

export const recipes = recipesRaw as RecipeCard[];
export const articles = articlesRaw as Article[];
export const categories = categoriesRaw as Record<string, CategoryMeta>;
export const creators = creatorsRaw.creators as { name: string; url?: string; count: number }[];
export const hubs = creatorsRaw.hubs as { name: string; url?: string; count: number }[];

export const DIET_VARIANT_META: CategoryMeta = { label: "Diet Variants", accent: "red" };

export function categoryMeta(cat: Category | null): CategoryMeta {
  if (!cat) return { label: "General", accent: "grey" };
  if (cat === "diet-variants") return DIET_VARIANT_META;
  return categories[cat] ?? { label: cat, accent: "grey" };
}

export function findArticleFor(parentPage: string): Article | undefined {
  return articles.find((a) => a.id === parentPage);
}

export function findById(id: string): { kind: "recipe"; item: RecipeCard } | { kind: "article"; item: Article } | undefined {
  const recipe = recipes.find((r) => r.id === id);
  if (recipe) return { kind: "recipe", item: recipe };
  const article = articles.find((a) => a.id === id);
  if (article) return { kind: "article", item: article };
  return undefined;
}

// Verbatim-Peat + diet-variant articles get their own featured cards on /recipes
export const featuredArticles = articles.filter(
  (a) => a.tier === "verbatim" || a.tier === "diet-variant"
);
