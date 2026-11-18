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
              <Link to="/book">
                <AccentChip accent="red">The 348-Page Book · Free Chapter →</AccentChip>
              </Link>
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
                Explore the book &amp; prints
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

      {/* Book + Print Shop Showcase */}
      <section className="border-y-2 border-ink bg-ink text-paper">
        <Container className="grid gap-10 py-16 lg:grid-cols-[240px_1fr] lg:items-center">
          <Link
            to="/book"
            className="mx-auto block w-52 overflow-hidden rounded-xl border-2 border-paper bg-paper shadow-hard transition-transform hover:-translate-y-1 sm:w-60"
          >
            <img
              src="/book/cover-front.jpg"
              alt="Cover of The Elusive Quest for the Ray Peat Diet"
              className="aspect-[2/3] w-full object-cover"
            />
          </Link>

          <div>
            <div className="flex flex-wrap gap-2">
              <AccentChip accent="yellow">First Edition · 348 Pages</AccentChip>
              <span className="inline-flex items-center rounded-full border-2 border-paper/40 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wide text-paper/80">
                Paperback $24.95 · Hardcover $34.95
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-black text-paper sm:text-4xl">
              The Elusive Quest for the Ray Peat Diet
            </h2>
            <p className="mt-1 font-serif text-lg italic text-yellow">
              A Guide to Food, Energy, and Vitality in His Own Words
            </p>
            <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-paper/85">
              Compiled and edited by Charlie Deist from fifty years of primary newsletters,
              correspondence, and transcripts—with 346 numbered source notes. Read the Coffee
              chapter free today or grab the 18×24 metabolic wall charts and Descartes woodcuts in
              the companion Print Shop.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="rounded-full border-2 border-paper bg-yellow px-6 py-3 font-display font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
              >
                Explore Book &amp; Read Coffee Free →
              </Link>
              <Link
                to="/merch"
                className="rounded-full border-2 border-paper bg-transparent px-6 py-3 font-display font-bold text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Browse 18×24 Print Shop →
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
