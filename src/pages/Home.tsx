import { Link } from "react-router-dom";
import { Container } from "@/components/Container";
import { AccentChip } from "@/components/Chip";
import { categories, recipes } from "@/lib/data";
import type { Category } from "@/types";

const CATEGORY_ORDER: Category[] = [
  "breakfast",
  "desserts",
  "ice-cream",
  "mains",
  "pizza-pasta-bread",
  "snacks-drinks",
  "technique",
];

export function Home() {
  const counts = Object.fromEntries(
    CATEGORY_ORDER.map((c) => [c, recipes.filter((r) => r.category === c).length])
  );

  return (
    <div className="grain">
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-ink">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <AccentChip accent="yellow">{recipes.length} recipes &amp; counting</AccentChip>
              <AccentChip accent="red">The book is coming</AccentChip>
            </div>
            <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Yes, you can
              <br />
              still eat <span className="relative inline-block">
                pizza.
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path d="M2 9 Q40 2 80 8 T160 6 T198 9" fill="none" stroke="#f0c742" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-lg font-serif text-xl leading-relaxed text-ink-2">
              Ray Peat's own kitchen — his pancakes, his custard, his homemade ice cream — plus
              hundreds of PD adaptations a real community has actually built: pizza, pasta,
              gummies, liver pâté, the works. No invented ratios. Every recipe says exactly
              where it came from.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/recipes"
                className="rounded-full border-2 border-ink bg-yellow px-6 py-3 font-display text-base font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
              >
                Browse recipes
              </Link>
              <Link
                to="/book"
                className="rounded-full border-2 border-ink bg-paper px-6 py-3 font-display text-base font-bold text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
              >
                About the book
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm rotate-1 rounded-2xl border-2 border-ink bg-paper-2 p-6 shadow-hard-lg">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-3">
              Straight from the source
            </p>
            <blockquote className="mt-3 font-serif text-2xl italic leading-snug text-ink">
              "I make a lot of custards... Just eggs, milk, sugar, and vanilla."
            </blockquote>
            <p className="mt-3 font-mono text-xs text-ink-3">— Ray Peat, on his favorite quick recipe</p>
            <Link
              to="/recipes/custard"
              className="mt-4 inline-block font-mono text-xs font-semibold text-ink underline"
            >
              Read the full recipe →
            </Link>
          </div>
        </Container>
      </section>

      {/* What this is */}
      <section className="border-b-2 border-ink bg-paper-2">
        <Container className="grid gap-8 py-14 sm:grid-cols-3">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-ink-3">01 — Peat's own words</div>
            <p className="mt-2 font-body text-ink-2">
              A handful of recipes Ray Peat actually gave, verbatim, in interviews — pancakes,
              custard, bone broth, salty snacks. Corpus-cited like everything on the encyclopedia.
            </p>
          </div>
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-ink-3">02 — What a real community cooks</div>
            <p className="mt-2 font-body text-ink-2">
              Forums, X, and recipe blogs have spent years turning Peat's principles into actual
              dinners. We went and pulled the real recipes — sourced, credited, and flagged clearly
              as community-built, not Peat's own teaching.
            </p>
          </div>
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-ink-3">03 — The reasoning, one click away</div>
            <p className="mt-2 font-body text-ink-2">
              Every recipe links back to the{" "}
              <a href="https://raypeat.wiki" target="_blank" rel="noreferrer" className="underline">
                EncycloPEATia
              </a>{" "}
              — why avoid wheat, why gelatin matters, why coconut oil behaves the way it does.
            </p>
          </div>
        </Container>
      </section>

      {/* Category grid */}
      <section>
        <Container className="py-16">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-black text-ink">Browse by category</h2>
            <Link to="/recipes" className="font-mono text-sm font-semibold underline">
              See all →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORY_ORDER.map((cat) => {
              const meta = categories[cat];
              return (
                <Link
                  key={cat}
                  to={`/recipes?category=${cat}`}
                  className="group rounded-xl border-2 border-ink bg-paper p-5 shadow-hard-sm transition-transform hover:-translate-y-1 hover:shadow-hard"
                >
                  <div className={`h-2 w-8 rounded-full`} style={{ backgroundColor: `var(--color-${meta.accent})` }} />
                  <div className="mt-3 font-display text-lg font-bold text-ink">{meta.label}</div>
                  <div className="mt-1 font-mono text-xs text-ink-3">{counts[cat] ?? 0} recipes</div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Book teaser */}
      <section className="border-y-2 border-ink bg-ink text-paper">
        <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <AccentChip accent="yellow">Coming soon</AccentChip>
            <h2 className="mt-4 font-display text-3xl font-black sm:text-4xl">The Ray Peat Diet — the book</h2>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-paper/85">
              Ray Peat, in his own words — compiled and edited by Charlie Deist. The same
              encyclopedia behind this site, re-voiced as a single sustained read: what to eat,
              why it works, and what to leave out.
            </p>
          </div>
          <Link
            to="/book"
            className="whitespace-nowrap rounded-full border-2 border-paper bg-yellow px-6 py-3 text-center font-display font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
          >
            Get the details →
          </Link>
        </Container>
      </section>
    </div>
  );
}
