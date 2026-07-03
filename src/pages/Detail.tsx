import { useParams, Link, Navigate } from "react-router-dom";
import { Container } from "@/components/Container";
import { AccentChip, OutlineChip, TierBadge } from "@/components/Chip";
import { MarkdownBody } from "@/components/MarkdownBody";
import { findById, findArticleFor, categoryMeta } from "@/lib/data";

export function Detail() {
  const { id } = useParams<{ id: string }>();
  const found = id ? findById(id) : undefined;

  if (!found) return <Navigate to="/recipes" replace />;

  if (found.kind === "article") {
    const a = found.item;
    return (
      <Container className="py-12">
        <Link to="/recipes" className="font-mono text-xs text-ink-3 hover:underline">
          ← All recipes
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <TierBadge tier={a.tier} />
          {a.category ? <OutlineChip>{categoryMeta(a.category).label}</OutlineChip> : null}
        </div>
        <h1 className="mt-4 font-display text-4xl font-black leading-tight text-ink sm:text-5xl">
          {a.title}
        </h1>
        {a.tldr ? (
          <p className="mt-4 max-w-2xl font-serif text-xl italic leading-relaxed text-ink-2">
            {a.tldr}
          </p>
        ) : null}
        <div className="mt-8 max-w-2xl">
          <MarkdownBody>{a.body}</MarkdownBody>
        </div>
      </Container>
    );
  }

  const r = found.item;
  const meta = categoryMeta(r.category);
  const parentArticle = findArticleFor(r.parentPage);

  return (
    <Container className="py-12">
      <Link to="/recipes" className="font-mono text-xs text-ink-3 hover:underline">
        ← All recipes
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <AccentChip accent={meta.accent}>{meta.label}</AccentChip>
        <TierBadge tier={r.tier} />
        {r.sourceHub ? <OutlineChip>{r.sourceHub}</OutlineChip> : null}
      </div>
      <h1 className="mt-4 font-display text-4xl font-black leading-tight text-ink sm:text-5xl">
        {r.title}
      </h1>

      <div className="mt-8 max-w-2xl rounded-xl border-2 border-ink bg-paper-2 p-6 shadow-hard-sm">
        <p className="font-body text-[17px] leading-relaxed text-ink-2">{r.blurb}</p>
      </div>

      {/* Attribution block — maximum credit, always visible */}
      <div className="mt-6 max-w-2xl rounded-xl border-2 border-dashed border-ink/50 p-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-3">Credit</p>
        <dl className="mt-3 space-y-2 font-body text-sm">
          {r.contributor ? (
            <div className="flex flex-wrap items-baseline gap-1.5">
              <dt className="text-ink-3">Recipe by</dt>
              <dd className="font-semibold text-ink">
                {r.contributorUrl ? (
                  <a href={r.contributorUrl} target="_blank" rel="noreferrer" className="underline decoration-yellow decoration-2 underline-offset-2">
                    {r.contributor} ↗
                  </a>
                ) : (
                  r.contributor
                )}
              </dd>
            </div>
          ) : null}
          {r.sourceHub ? (
            <div className="flex flex-wrap items-baseline gap-1.5">
              <dt className="text-ink-3">Published on</dt>
              <dd className="font-semibold text-ink">
                {r.sourceUrl ? (
                  <a href={r.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-yellow decoration-2 underline-offset-2">
                    {r.sourceHub} ↗
                  </a>
                ) : (
                  r.sourceHub
                )}
              </dd>
            </div>
          ) : r.sourceUrl ? (
            <div className="flex flex-wrap items-baseline gap-1.5">
              <dt className="text-ink-3">Original source</dt>
              <dd className="font-semibold text-ink">
                <a href={r.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-yellow decoration-2 underline-offset-2">
                  View it there ↗
                </a>
              </dd>
            </div>
          ) : null}
          {!r.contributor && !r.sourceHub && !r.sourceUrl ? (
            <p className="text-ink-3">
              General community knowledge circulating across forums — no single attributable
              creator found for this one.
            </p>
          ) : null}
        </dl>
        <p className="mt-3 font-mono text-[11px] text-ink-3">
          Community-sourced — not Ray Peat's own teaching. See{" "}
          <Link to="/sources" className="underline">Sources &amp; creators</Link> for the full
          directory and sourcing discipline.
        </p>
      </div>

      {parentArticle ? (
        <div className="mt-6 max-w-2xl">
          <Link
            to={`/recipes/${parentArticle.id}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-semibold shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
          >
            Read the full "{parentArticle.title}" write-up →
          </Link>
        </div>
      ) : null}
    </Container>
  );
}
