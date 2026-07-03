import { Link } from "react-router-dom";
import type { RecipeCard } from "@/types";
import { categoryMeta } from "@/lib/data";
import { AccentChip, OutlineChip } from "@/components/Chip";

export function RecipeCardTile({ recipe }: { recipe: RecipeCard }) {
  const meta = categoryMeta(recipe.category);
  return (
    <div className="group flex flex-col rounded-xl border-2 border-ink bg-paper p-4 shadow-hard-sm transition-transform hover:-translate-y-1 hover:shadow-hard">
      <div className="flex flex-wrap items-center gap-1.5">
        <AccentChip accent={meta.accent}>{meta.label}</AccentChip>
        {recipe.sourceHub ? <OutlineChip>{recipe.sourceHub}</OutlineChip> : null}
      </div>
      <Link to={`/recipes/${recipe.id}`} className="mt-3">
        <h3 className="font-display text-lg font-bold leading-snug text-ink group-hover:underline">
          {recipe.title}
        </h3>
      </Link>
      <p className="mt-1.5 line-clamp-3 font-body text-sm text-ink-2">{recipe.blurb}</p>
      {recipe.contributor ? (
        <p className="mt-2 font-mono text-[11px] text-ink-3">
          by{" "}
          {recipe.contributorUrl ? (
            <a
              href={recipe.contributorUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-semibold text-ink underline decoration-yellow decoration-2 underline-offset-2"
            >
              {recipe.contributor} ↗
            </a>
          ) : (
            <span className="font-semibold text-ink">{recipe.contributor}</span>
          )}
        </p>
      ) : null}
      <div className="mt-auto flex items-center justify-between pt-3">
        <Link to={`/recipes/${recipe.id}`} className="font-mono text-xs font-semibold text-ink group-hover:underline">
          Read recipe →
        </Link>
        {recipe.sourceUrl ? (
          <a
            href={recipe.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-ink-3 hover:text-ink hover:underline"
          >
            original ↗
          </a>
        ) : null}
      </div>
    </div>
  );
}
