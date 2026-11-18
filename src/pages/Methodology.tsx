import { Link } from "react-router-dom";
import { Container } from "@/components/Container";
import { AccentChip, OutlineChip } from "@/components/Chip";
import { BOOK_META } from "@/data/book";

const PIPELINE_STEPS = [
  {
    num: "01",
    title: "Ingest & Attribute Every Line",
    body: "264 radio interviews, 249 newsletters, and 244 email topics (~812 primary sources) were transcribed, speaker-tagged, and indexed into 34,017 line-numbered blocks so no quote ever floats loose from who spoke it.",
  },
  {
    num: "02",
    title: "Synthesize the Interlinked Encyclopedia",
    body: "From those raw blocks we compiled 300+ cross-linked wiki entries on raypeat.wiki and extracted 251 verified recipes onto raypeatdiet.com—keeping Peat's verbatim kitchen habits clearly separate from community adaptations.",
  },
  {
    num: "03",
    title: "Run Your Own Cited AI Coach Locally",
    body: "The entire Markdown wiki and interview corpus is public on GitHub. Clone it once, open it in Obsidian, Claude Code, or Cursor, and you have a private research partner that cites exact transcripts instead of guessing.",
  },
  {
    num: "04",
    title: "Assemble & Typeset the Print Book",
    body: "Every Q&A in The Elusive Quest for the Ray Peat Diet passed automated provenance checks tying all 346 numbered endnotes back to exact transcript lines before typesetting the 348-page interior for print.",
  },
];

export function Methodology() {
  return (
    <div className="grain">
      <section className="border-b-2 border-ink bg-paper">
        <Container className="py-12 sm:py-16">
          <div className="flex flex-wrap gap-2">
            <AccentChip accent="yellow">How It&apos;s Built</AccentChip>
            <OutlineChip>Open Corpus · Zero Ghostwriting</OutlineChip>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-black leading-[1.04] tracking-tight text-ink sm:text-5xl">
            How Fifty Years of Talks Became a Cited Wiki, AI Coach, and Print Book
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-ink-2">
            No LLM wrote Ray Peat&apos;s answers. Every layer of this project—from{" "}
            <a href={BOOK_META.wikiUrl} target="_blank" rel="noreferrer" className="underline">
              raypeat.wiki
            </a>{" "}
            and{" "}
            <Link to="/book" className="underline">
              the 348-page book
            </Link>{" "}
            to the recipes—runs on plain-text provenance back to{" "}
            <a href={BOOK_META.primarySourceUrl} target="_blank" rel="noreferrer" className="underline">
              RayPeat.com
            </a>{" "}
            and recorded interviews.
          </p>
        </Container>
      </section>

      {/* 4 Pipeline Steps */}
      <section className="border-b-2 border-ink bg-paper-2">
        <Container className="py-12">
          <div className="grid gap-5 md:grid-cols-2">
            {PIPELINE_STEPS.map((step) => (
              <div key={step.num} className="rounded-2xl border-2 border-ink bg-paper p-6 shadow-hard-sm">
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-red">
                  Stage {step.num}
                </div>
                <h2 className="mt-2 font-display text-2xl font-black text-ink">{step.title}</h2>
                <p className="mt-2.5 font-body text-sm leading-relaxed text-ink-2">{step.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* DIY Git Clone Coach */}
      <section className="border-b-2 border-ink bg-paper">
        <Container className="grid gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <AccentChip accent="red">Run It Yourself</AccentChip>
            <h2 className="mt-3 font-display text-3xl font-black text-ink">
              Clone the Whole Brain Into Your Own AI Coach
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-ink-2">
              Want an always-available bioenergetic research assistant that never invents physiology?
              Clone the open Markdown repository, open the folder inside Claude Code, Codex,
              Cursor, or Obsidian, and ask it questions against the 300+ wiki articles and
              transcripts directly—or use{" "}
              <a
                href={`${BOOK_META.wikiUrl}/ask`}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Ask Peat
              </a>{" "}
              online or email{" "}
              <a href={`mailto:${BOOK_META.askEmail}`} className="underline">
                {BOOK_META.askEmail}
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://github.com/cdeistopened/raypeat-wiki"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-ink bg-yellow px-5 py-2.5 font-display text-xs font-bold text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Open GitHub Corpus ↗
              </a>
              <a
                href={`${BOOK_META.wikiUrl}/methodology`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-ink bg-paper-2 px-5 py-2.5 font-mono text-xs font-bold text-ink hover:bg-paper"
              >
                See Wiki Engineering Notes ↗
              </a>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-ink bg-ink p-5 font-mono text-xs text-paper shadow-hard">
            <div className="text-yellow"># 1. Pull the full markdown wiki + transcripts</div>
            <div className="mt-1 select-all">git clone https://github.com/cdeistopened/raypeat-wiki.git</div>
            <div className="mt-4 text-yellow"># 2. Step inside &amp; open with your AI coding tool</div>
            <div className="mt-1 select-all">cd raypeat-wiki &amp;&amp; claude</div>
            <div className="mt-4 text-yellow"># 3. Ask cited questions (always trace file:line!)</div>
            <div className="mt-1 text-paper/80">
              &ldquo;Search transcripts for what Ray said about raw carrot salad vs. bamboo shoots,
              with exact episode dates and line numbers.&rdquo;
            </div>
          </div>
        </Container>
      </section>

      {/* Creative Intelligence Agency Services Plug */}
      <section className="bg-ink text-paper">
        <Container className="py-14">
          <div className="rounded-2xl border-2 border-paper/40 bg-paper/5 p-6 sm:p-10">
            <span className="inline-block rounded-full border-2 border-yellow bg-yellow px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
              Creative Intelligence Agency
            </span>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-black leading-tight text-paper sm:text-4xl">
              Want Your Podcast, Archive, or Research Turned Into a Wiki, AI Coach, and Book?
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-paper/85">
              I built this entire stack—and similar citation-backed encyclopedias and books for
              long-running podcasts, physicians, founders, and thinkers—at{" "}
              <a
                href={BOOK_META.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="text-yellow underline"
              >
                Creative Intelligence Agency
              </a>
              . If you have 50+ interviews, a decade of newsletters, or an audience asking the same
              deep questions every week, we can turn your backlog into a living knowledge base and a
              publishable &ldquo;in your own words&rdquo; volume.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BOOK_META.agencyUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-paper bg-yellow px-6 py-3 font-display text-sm font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
              >
                Explore Creative Intelligence Agency ↗
              </a>
              <a
                href="mailto:chdeist@gmail.com?subject=Archive%20to%20Wiki%20%26%20Book%20Inquiry"
                className="rounded-full border-2 border-paper bg-transparent px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Drop Charlie a Line ✉
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
