import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";

const links = [
  { to: "/recipes", label: "Recipes" },
  { to: "/book", label: "The Book", highlight: true },
  { to: "/merch", label: "Print Shop" },
  { to: "/sources", label: "Sources" },
  { to: "/methodology", label: "How It's Built" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-baseline gap-2 overflow-hidden">
          <span className="whitespace-nowrap font-display text-lg font-black tracking-tight text-ink sm:text-xl">
            The Ray Peat Diet
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-ink-3 lg:inline">
            recipes · book · prints
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 font-mono text-xs md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition-colors",
                  isActive ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2"
                )
              }
            >
              <span>{l.label}</span>
              {l.highlight ? (
                <span className="rounded bg-yellow px-1.5 py-0.5 text-[9px] font-bold uppercase text-ink">
                  New
                </span>
              ) : null}
            </NavLink>
          ))}
          <a
            href="https://raypeat.wiki"
            target="_blank"
            rel="noreferrer"
            className="ml-1 flex items-center gap-1 rounded-full border-2 border-ink bg-paper px-3 py-1 font-semibold text-ink-2 shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
          >
            EncycloPEATia <span aria-hidden>↗</span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper md:hidden"
        >
          <span className="font-mono text-lg leading-none">{open ? "×" : "≡"}</span>
        </button>
      </Container>

      {/* Mobile menu panel */}
      {open ? (
        <div className="border-t-2 border-ink bg-paper md:hidden">
          <Container className="flex flex-col gap-1 py-3 font-mono text-sm">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between rounded-lg px-3 py-2",
                    isActive ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2"
                  )
                }
              >
                <span>{l.label}</span>
                {l.highlight ? (
                  <span className="rounded bg-yellow px-1.5 py-0.5 text-[10px] font-bold uppercase text-ink">
                    New
                  </span>
                ) : null}
              </NavLink>
            ))}
            <a
              href="https://raypeat.wiki"
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center justify-between rounded-lg border-2 border-ink bg-paper-2 px-3 py-2 text-ink-2"
            >
              <span>EncycloPEATia</span>
              <span aria-hidden>↗</span>
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
