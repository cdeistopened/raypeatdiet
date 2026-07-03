import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Container } from "@/components/Container";
import { RecipeCardTile } from "@/components/RecipeCardTile";
import { AccentChip } from "@/components/Chip";
import { categories, recipes, featuredArticles, DIET_VARIANT_META } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";
import { Link } from "react-router-dom";

const CATEGORY_ORDER: Category[] = [
  "breakfast",
  "desserts",
  "ice-cream",
  "mains",
  "pizza-pasta-bread",
  "snacks-drinks",
  "technique",
];

const TIER_FILTERS: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  { key: "verbatim", label: "Ray Peat, verbatim" },
  { key: "community", label: "Community-built" },
  { key: "source-index", label: "Recipe hubs" },
];

const PAGE_SIZE = 24;

export function Recipes() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get("category") as Category | null;
  const [tier, setTier] = useState("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      if (activeCategory && r.category !== activeCategory) return false;
      if (tier !== "all" && r.tier !== tier) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (
          !r.title.toLowerCase().includes(q) &&
          !r.blurb.toLowerCase().includes(q) &&
          !(r.contributor ?? "").toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [activeCategory, tier, query]);

  const page = filtered.slice(0, visible);

  function setCategory(cat: Category | null) {
    const next = new URLSearchParams(params);
    if (cat) next.set("category", cat);
    else next.delete("category");
    setParams(next, { replace: true });
    setVisible(PAGE_SIZE);
  }

  function updateQuery(q: string) {
    setQuery(q);
    setVisible(PAGE_SIZE);
  }

  function updateTier(t: string) {
    setTier(t);
    setVisible(PAGE_SIZE);
  }

  return (
    <Container className="py-12">
      <h1 className="font-display text-4xl font-black text-ink sm:text-5xl">Browse recipes</h1>
      <p className="mt-3 max-w-2xl font-serif text-lg text-ink-2">
        {recipes.length} recipes across {CATEGORY_ORDER.length} categories — Ray Peat's own words
        plus a real community's PD adaptations, every one credited and sourced.
      </p>

      {!activeCategory && !query && tier === "all" ? (
        <div className="mt-8 rounded-xl border-2 border-ink bg-paper-2 p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-3">Start here</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {featuredArticles.map((a) => (
              <Link
                key={a.id}
                to={`/recipes/${a.id}`}
                className="rounded-lg border-2 border-ink bg-paper p-4 shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
              >
                <AccentChip accent={a.tier === "verbatim" ? "yellow" : DIET_VARIANT_META.accent}>
                  {a.tier === "verbatim" ? "Ray Peat, verbatim" : "Diet variant"}
                </AccentChip>
                <div className="mt-2 font-display text-base font-bold">{a.title}</div>
                <p className="mt-1 line-clamp-2 font-body text-sm text-ink-3">{a.tldr}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {/* Filters */}
      <div className="sticky top-16 z-10 -mx-5 mt-8 border-y-2 border-ink bg-paper/95 px-5 py-4 backdrop-blur sm:mx-0 sm:rounded-xl sm:border-2">
        <input
          type="search"
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
          placeholder="Search recipes, ingredients, contributors…"
          className="w-full rounded-full border-2 border-ink bg-paper px-4 py-2 font-body text-sm outline-none placeholder:text-ink-3 focus:ring-2 focus:ring-yellow"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => setCategory(null)}
            className={cn(
              "rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-semibold",
              !activeCategory ? "bg-ink text-paper" : "bg-paper text-ink-2 hover:bg-paper-2"
            )}
          >
            All categories
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-semibold",
                activeCategory === cat ? "bg-ink text-paper" : "bg-paper text-ink-2 hover:bg-paper-2"
              )}
            >
              {categories[cat].label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 border-t border-dotted border-ink/30 pt-3">
          {TIER_FILTERS.map((t) => (
            <button
              key={t.key}
              onClick={() => updateTier(t.key)}
              className={cn(
                "rounded-full px-3 py-1 font-mono text-xs",
                tier === t.key ? "bg-yellow font-semibold text-ink" : "text-ink-3 hover:text-ink"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-ink-3">
        {filtered.length} result{filtered.length === 1 ? "" : "s"}
        {filtered.length > page.length ? ` — showing ${page.length}` : ""}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {page.map((r) => (
          <RecipeCardTile key={r.id} recipe={r} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-10 font-body text-ink-3">
          Nothing matched that search — try a broader term or clear the filters.
        </p>
      ) : null}
      {filtered.length > page.length ? (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="rounded-full border-2 border-ink bg-paper px-6 py-2.5 font-display font-bold text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
          >
            Show {Math.min(PAGE_SIZE, filtered.length - page.length)} more →
          </button>
        </div>
      ) : null}
    </Container>
  );
}
