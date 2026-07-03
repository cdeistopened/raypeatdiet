import { Container } from "@/components/Container";
import { MarkdownBody } from "@/components/MarkdownBody";
import { articles, creators, hubs } from "@/lib/data";

export function Sources() {
  const directory = articles.find((a) => a.id === "community-recipe-hubs-and-creators");

  return (
    <Container className="py-12">
      <h1 className="font-display text-4xl font-black text-ink sm:text-5xl">Sources &amp; creators</h1>
      <p className="mt-3 max-w-2xl font-serif text-lg text-ink-2">
        Every recipe on this site is credited. This is the full directory — the people, the
        hub sites, and the forums this whole category was built from.
      </p>

      <h2 className="mt-12 font-display text-2xl font-bold text-ink">Recipe creators</h2>
      <p className="mt-1 font-body text-sm text-ink-3">
        Named individuals credited on one or more recipes, ranked by how many we have from them.
        Linked wherever we could confirm a real profile or site.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {creators.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-lg border-2 border-ink bg-paper p-4 shadow-hard-sm"
          >
            <div>
              <div className="font-display font-bold text-ink">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" className="underline decoration-yellow decoration-2 underline-offset-2">
                    {c.name} ↗
                  </a>
                ) : (
                  c.name
                )}
              </div>
              <div className="font-mono text-xs text-ink-3">
                {c.count} recipe{c.count === 1 ? "" : "s"}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold text-ink">Recipe hubs</h2>
      <p className="mt-1 font-body text-sm text-ink-3">
        The crowdsourced sites and cookbooks these recipes were pulled from.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {hubs.map((h) => (
          <a
            key={h.name}
            href={h.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg border-2 border-ink bg-paper-2 p-4 shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
          >
            <div>
              <div className="font-display font-bold text-ink">{h.name} ↗</div>
              <div className="font-mono text-xs text-ink-3">
                {h.count} recipe{h.count === 1 ? "" : "s"}
              </div>
            </div>
          </a>
        ))}
      </div>

      {directory ? (
        <div className="mt-14 max-w-2xl border-t-2 border-dotted border-ink/30 pt-10">
          <h2 className="font-display text-2xl font-bold text-ink">The full directory</h2>
          <p className="mt-1 font-mono text-xs text-ink-3">
            What's verified, what's paywalled, what couldn't be accessed — the complete accounting.
          </p>
          <MarkdownBody>{directory.body}</MarkdownBody>
        </div>
      ) : null}
    </Container>
  );
}
