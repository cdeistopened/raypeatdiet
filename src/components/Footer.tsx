import { Link } from "react-router-dom";
import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-paper-2">
      <Container className="grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <div className="font-display text-lg font-black">The Ray Peat Diet</div>
          <p className="mt-2 max-w-xs font-body text-sm text-ink-3">
            Peat's own kitchen, plus what a real community actually cooks. Part of the
            EncycloPEATia project.
          </p>
        </div>
        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-3">
            Explore
          </div>
          <ul className="mt-3 space-y-2 font-body text-sm">
            <li><Link to="/recipes" className="hover:underline">Browse recipes</Link></li>
            <li><Link to="/book" className="hover:underline">The book (coming soon)</Link></li>
            <li><Link to="/sources" className="hover:underline">Sources &amp; creators</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-3">
            Elsewhere
          </div>
          <ul className="mt-3 space-y-2 font-body text-sm">
            <li>
              <a href="https://raypeat.wiki" target="_blank" rel="noreferrer" className="hover:underline">
                EncycloPEATia (the wiki) ↗
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-ink/20 py-4">
        <Container>
          <p className="font-mono text-[11px] text-ink-3">
            Not medical advice. Community-sourced content is flagged as such throughout — see{" "}
            <Link to="/sources" className="underline">Sources &amp; creators</Link>.
          </p>
        </Container>
      </div>
    </footer>
  );
}
