import { Link } from "react-router-dom";
import { Container } from "@/components/Container";
import { AccentChip } from "@/components/Chip";

export function Book() {
  return (
    <Container className="py-12">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <AccentChip accent="yellow">Coming soon</AccentChip>
          <h1 className="mt-4 font-display text-4xl font-black leading-tight text-ink sm:text-5xl">
            The Ray Peat Diet
          </h1>
          <p className="mt-2 font-mono text-sm text-ink-3">Compiled &amp; edited by Charlie Deist</p>

          <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-ink-2">
            Ray Peat, in his own words. Not a paraphrase, not a "here's what Peat basically
            said" — the actual sentences, pulled from fifty years of newsletters, interviews,
            and letters, arranged so the argument reads as one continuous book instead of a
            scattered archive.
          </p>

          <div className="mt-8 space-y-6 max-w-xl">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">What it is</h2>
              <p className="mt-1 font-body text-ink-2">
                The same research behind the{" "}
                <a href="https://raypeat.wiki" target="_blank" rel="noreferrer" className="underline">
                  EncycloPEATia
                </a>{" "}
                encyclopedia, re-voiced as a single sustained read — an honest editor asking
                the questions, Peat answering in his own flowing words, every claim traceable
                back to its source.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">How it's organized</h2>
              <p className="mt-1 font-body text-ink-2">
                Three movements: the foundations rebuilt from first principles, food categories
                ranked best to worst, then supplements and the common problems Peat spent
                decades getting asked about.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-ink">What it isn't</h2>
              <p className="mt-1 font-body text-ink-2">
                Not a cookbook, and not this site — the recipes here are a separate,
                community-built layer sitting on top of Peat's own framework.{" "}
                <Link to="/recipes" className="underline">Browse them →</Link>
              </p>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border-2 border-ink bg-ink p-6 text-paper shadow-hard-lg">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/60">Status</p>
          <p className="mt-2 font-display text-2xl font-bold">In progress</p>
          <p className="mt-3 font-body text-sm text-paper/80">
            No release date yet. The fastest way to follow along is the encyclopedia itself —
            every chapter is drawn straight from it.
          </p>
          <a
            href="https://raypeat.wiki"
            target="_blank"
            rel="noreferrer"
            className="mt-5 block rounded-full border-2 border-paper bg-yellow px-4 py-2 text-center font-display font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
          >
            Read the encyclopedia ↗
          </a>
        </aside>
      </div>
    </Container>
  );
}
