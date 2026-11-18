import { useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "@/components/Container";
import { AccentChip, OutlineChip } from "@/components/Chip";
import { SampleChapterBox } from "@/components/SampleChapterBox";
import { BOOK_EDITIONS, BOOK_META, BOOK_PARTS, type BookEdition } from "@/data/book";
import { cn } from "@/lib/utils";

type GalleryView = "front" | "wrap" | "coffee" | "inside";

const GALLERY_VIEWS: { id: GalleryView; label: string; src: string; caption: string }[] = [
  {
    id: "front",
    label: "Front Cover",
    src: "/book/cover-front.jpg",
    caption: "First Edition cover — Raymond Peat astride Blake's Tyger.",
  },
  {
    id: "wrap",
    label: "Full Paperback Wrap",
    src: "/book/cover-wrap.jpg",
    caption: "Complete 6 × 9 in matte wrap (back cover, spine, front panel).",
  },
  {
    id: "coffee",
    label: "Ch. 4 Coffee Spread",
    src: "/book/spread-coffee.jpg",
    caption: "Actual interior spread (pp. 90–91): editorial framing + verbatim Q&A.",
  },
  {
    id: "inside",
    label: "Mailbag & Citations",
    src: "/book/spread-inside.jpg",
    caption: "Archived correspondence box & numbered primary-source citation (pp. 96–97).",
  },
];

export function Book() {
  const [selectedEdition, setSelectedEdition] = useState<BookEdition["id"]>("paperback");
  const [view, setView] = useState<GalleryView>("front");
  const currentView = GALLERY_VIEWS.find((v) => v.id === view) ?? GALLERY_VIEWS[0];
  const currentEdition = BOOK_EDITIONS.find((e) => e.id === selectedEdition) ?? BOOK_EDITIONS[0];

  function jumpToSample() {
    const el = document.getElementById("sample");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="grain">
      {/* Launch Hero */}
      <section className="border-b-2 border-ink bg-paper">
        <Container className="py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:items-start">
            {/* Cover & Spread Gallery */}
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ink p-2 shadow-hard-lg">
                <img
                  src={currentView.src}
                  alt={currentView.caption}
                  className={cn(
                    "w-full rounded-xl border border-ink/40 object-contain",
                    view === "front" ? "aspect-[2/3] object-cover" : "bg-ink"
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-[11px] sm:grid-cols-4 lg:grid-cols-2">
                {GALLERY_VIEWS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setView(v.id)}
                    className={cn(
                      "rounded-lg border-2 border-ink px-2.5 py-2 font-semibold transition-all text-left",
                      view === v.id
                        ? "bg-yellow text-ink shadow-hard-sm"
                        : "bg-paper-2 text-ink-2 hover:bg-paper"
                    )}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <p className="font-mono text-xs text-ink-3">{currentView.caption}</p>
            </div>

            {/* Book Details & Edition Picker */}
            <div>
              <div className="flex flex-wrap gap-2">
                <AccentChip accent="yellow">{BOOK_META.editionLabel}</AccentChip>
                <OutlineChip>
                  {BOOK_META.pages} Pages · {BOOK_META.chapters} Chapters · {BOOK_META.endnotes} Source Notes
                </OutlineChip>
              </div>

              <h1 className="mt-4 font-display text-4xl font-black leading-[1.02] tracking-tight text-ink sm:text-5xl">
                {BOOK_META.title}
              </h1>
              <p className="mt-2 font-serif text-xl italic text-ink-2 sm:text-2xl">
                {BOOK_META.subtitle}
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ink-3">
                {BOOK_META.subjectLine}
              </p>

              <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-ink-2">
                Ray Peat never wrote a single introductory diet book. For fifty years his ideas lived
                across technical newsletters, essays, correspondence, and hundreds of hours of live
                radio interviews. This volume braids those verbatim sources into a continuous
                thirteen-chapter conversation—from why the standard diet picture is upside down, to
                coffee, fruit, milk, butter, broth, thyroid, light, and reading your own pulse and
                temperature.
              </p>

              {/* Format Cards */}
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {BOOK_EDITIONS.map((ed) => {
                  const active = selectedEdition === ed.id;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setSelectedEdition(ed.id)}
                      className={cn(
                        "flex flex-col rounded-xl border-2 border-ink p-4 text-left transition-all",
                        active
                          ? "bg-yellow/35 shadow-hard -translate-y-0.5"
                          : "bg-paper-2 shadow-hard-sm hover:bg-paper"
                      )}
                    >
                      <div className="flex w-full items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-black text-ink">{ed.label}</span>
                        <span className="font-mono text-base font-bold text-ink">{ed.price}</span>
                      </div>
                      <span className="mt-1.5 font-mono text-[11px] text-ink-3">{ed.specs}</span>
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-3">
                        {ed.isbn.startsWith("979") ? `ISBN ${ed.isbn}` : ed.isbn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action Row */}
              <div className="mt-6 rounded-xl border-2 border-ink bg-paper-2 p-5 shadow-hard-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-ink-3">
                      Selected Format · {currentEdition.label} ({currentEdition.price})
                    </div>
                    <p className="mt-1 font-body text-sm text-ink-2">{currentEdition.note}</p>
                  </div>
                  {currentEdition.amazonUrl ? (
                    <a
                      href={currentEdition.amazonUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="whitespace-nowrap rounded-full border-2 border-ink bg-yellow px-6 py-3 text-center font-display text-sm font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
                    >
                      Order on Amazon ↗
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={jumpToSample}
                      className="whitespace-nowrap rounded-full border-2 border-ink bg-yellow px-6 py-3 text-center font-display text-sm font-bold text-ink shadow-hard transition-transform hover:-translate-y-0.5"
                    >
                      Get Launch Link &amp; Free Chapter ↓
                    </button>
                  )}
                </div>
                {!currentEdition.amazonUrl ? (
                  <p className="mt-3 font-mono text-[11px] text-ink-3">
                    Print proofs are finalized (348 pp, KDP Paperback &amp; Hardcover). Enter your email
                    below to read Chapter 4 (&ldquo;Coffee&rdquo;) free immediately and receive the
                    Amazon launch link first.
                  </p>
                ) : null}
              </div>

              {/* Quick proof strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
                {[
                  { k: "348 Pages", v: "Pure typography edition" },
                  { k: "214 Q&As", v: "Verbatim from 812 sources" },
                  { k: "346 Notes", v: "Line-level citations" },
                  { k: "13 Chapters", v: "Food, thyroid, sleep & labs" },
                ].map((stat) => (
                  <div key={stat.k} className="rounded-lg border-2 border-ink bg-paper p-3">
                    <div className="font-bold text-ink">{stat.k}</div>
                    <div className="mt-0.5 text-[11px] text-ink-3">{stat.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Free Sample Chapter Gate */}
      <section className="border-b-2 border-ink bg-paper-2">
        <Container className="py-12">
          <SampleChapterBox selectedEdition={selectedEdition} source="book-page-coffee-gate" />
        </Container>
      </section>

      {/* Full Table of Contents */}
      <section className="border-b-2 border-ink bg-paper">
        <Container className="py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <AccentChip accent="red">Complete Contents</AccentChip>
              <h2 className="mt-3 font-display text-3xl font-black text-ink sm:text-4xl">
                Three Parts, Thirteen Chapters, 314+ Pages of Text &amp; Notes
              </h2>
            </div>
            <Link
              to="/recipes"
              className="font-mono text-xs font-bold uppercase tracking-wider text-ink underline"
            >
              Plus 251 kitchen recipes on this site →
            </Link>
          </div>

          <div className="mt-8 space-y-8">
            {BOOK_PARTS.map((part) => (
              <div key={part.partLabel} className="rounded-2xl border-2 border-ink bg-paper-2 p-5 sm:p-6 shadow-hard-sm">
                <div className="flex flex-wrap items-baseline gap-3 border-b-2 border-ink/20 pb-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-red">
                    {part.partLabel}
                  </span>
                  <h3 className="font-display text-xl font-black text-ink">{part.title}</h3>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {part.chapters.map((ch) => (
                    <div
                      key={ch.number}
                      className={cn(
                        "rounded-xl border-2 border-ink bg-paper p-4",
                        ch.freeSample && "bg-yellow/20"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="font-bold text-ink">{ch.number}</span>
                        <span className="text-ink-3">p. {ch.page}</span>
                      </div>
                      <div className="mt-1.5 font-display text-base font-bold text-ink">
                        {ch.title}
                      </div>
                      <p className="mt-1.5 font-body text-xs leading-relaxed text-ink-2">
                        {ch.summary}
                      </p>
                      {ch.freeSample ? (
                        <button
                          type="button"
                          onClick={jumpToSample}
                          className="mt-3 inline-block rounded-full border border-ink bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink"
                        >
                          Free Sample Chapter ↓
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Editorial Standard + Merch + Methodology Cross-Sell */}
      <section className="bg-paper-2">
        <Container className="grid gap-6 py-14 lg:grid-cols-3">
          <div className="rounded-2xl border-2 border-ink bg-paper p-6 shadow-hard-sm">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-red">
              Verbatim Promise
            </div>
            <h3 className="mt-2 font-display text-xl font-black text-ink">
              Not Ray Peat — Only Ray&apos;s Words
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-2">
              Independent posthumous compilation edited by Charlie Deist. Not affiliated with or
              endorsed by the estate or publishers of Raymond Peat, PhD (1936–2022). Every quoted
              passage traces back to{" "}
              <a
                href={BOOK_META.primarySourceUrl}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                RayPeat.com
              </a>{" "}
              and his recorded interviews. Educational only; not medical advice.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-ink bg-paper p-6 shadow-hard-sm">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-ink-3">
              Companion Studio Prints
            </div>
            <h3 className="mt-2 font-display text-xl font-black text-ink">
              18×24 Posters Held From Print
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-2">
              The First Edition interior stays pure typography, so the physiological woodcuts,
              3:00 AM liver glycogen diagram, cholesterol spillway chart, and Blake plates live in
              the Print Shop.
            </p>
            <Link
              to="/merch"
              className="mt-4 inline-block rounded-full border-2 border-ink bg-yellow px-4 py-2 font-display text-xs font-bold text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Browse Prints &amp; Goods →
            </Link>
          </div>

          <div className="rounded-2xl border-2 border-ink bg-ink p-6 text-paper shadow-hard-sm">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-yellow">
              How It Was Built
            </div>
            <h3 className="mt-2 font-display text-xl font-black text-paper">
              812 Sources → Wiki, AI Coach &amp; Book
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-paper/80">
              See the open-source markdown pipeline behind EncycloPEATia and the book, clone the
              AI coach locally, or commission Creative Intelligence Agency for your own archive.
            </p>
            <Link
              to="/methodology"
              className="mt-4 inline-block rounded-full border-2 border-paper bg-paper px-4 py-2 font-display text-xs font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              Read Methodology &amp; Services →
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
