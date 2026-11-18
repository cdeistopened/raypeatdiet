import { Link } from "react-router-dom";
import { Container } from "@/components/Container";
import { BOOK_META } from "@/data/book";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-paper-2">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-display text-lg font-black">The Ray Peat Diet</div>
          <p className="mt-2 max-w-xs font-body text-sm text-ink-3">
            Peat&apos;s own kitchen, 251 community adaptations, the 348-page verbatim book, and
            studio prints from the EncycloPEATia project.
          </p>
          <p className="mt-3 font-mono text-xs text-ink-2">
            Inbox:{" "}
            <a href={`mailto:${BOOK_META.askEmail}`} className="underline">
              {BOOK_META.askEmail}
            </a>
          </p>
        </div>

        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-3">
            Explore
          </div>
          <ul className="mt-3 space-y-2 font-body text-sm">
            <li><Link to="/recipes" className="hover:underline">Browse 251 recipes</Link></li>
            <li><Link to="/book" className="hover:underline font-semibold">The Book (First Edition)</Link></li>
            <li><Link to="/book#sample" className="hover:underline">Free Coffee chapter PDF</Link></li>
            <li><Link to="/merch" className="hover:underline">Print Shop (18×24 posters)</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-3">
            Sources &amp; Method
          </div>
          <ul className="mt-3 space-y-2 font-body text-sm">
            <li><Link to="/sources" className="hover:underline">Recipe sources &amp; creators</Link></li>
            <li><Link to="/methodology" className="hover:underline">How the book &amp; wiki were built</Link></li>
            <li>
              <a href={BOOK_META.wikiUrl} target="_blank" rel="noreferrer" className="hover:underline">
                EncycloPEATia (raypeat.wiki) ↗
              </a>
            </li>
            <li>
              <a href={BOOK_META.primarySourceUrl} target="_blank" rel="noreferrer" className="hover:underline">
                RayPeat.com (Primary Sources) ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-3">
            Built By
          </div>
          <p className="mt-3 font-body text-sm text-ink-2">
            Compiled &amp; edited by Charlie Deist via{" "}
            <a href={BOOK_META.agencyUrl} target="_blank" rel="noreferrer" className="underline font-semibold">
              Creative Intelligence Agency ↗
            </a>
            .
          </p>
          <p className="mt-2 font-body text-xs text-ink-3">
            Have a podcast or archive you want turned into a cited wiki, AI coach, and print book?{" "}
            <Link to="/methodology" className="underline">See the pipeline →</Link>
          </p>
        </div>
      </Container>

      <div className="border-t-2 border-ink/25 bg-paper py-5">
        <Container className="space-y-2">
          <p className="font-mono text-[11px] leading-relaxed text-ink-2">
            <strong className="text-ink">Independent Compilation — Not Ray Peat:</strong>{" "}
            Raymond Peat, PhD (1936–2022) had no involvement with this website or companion book.
            Nothing here is affiliated with, sponsored by, or endorsed by his estate, heirs, or
            original publishers.{" "}
            <a href={BOOK_META.primarySourceUrl} target="_blank" rel="noreferrer" className="underline">
              RayPeat.com
            </a>{" "}
            and his books are always the primary sources.
          </p>
          <p className="font-mono text-[11px] text-ink-3">
            Educational and historical reference only — not medical advice. Community-sourced recipes
            are flagged throughout; see <Link to="/sources" className="underline">Sources &amp; creators</Link>.
          </p>
        </Container>
      </div>
    </footer>
  );
}
