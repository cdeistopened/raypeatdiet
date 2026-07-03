import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";

const links = [
  { to: "/recipes", label: "Recipes" },
  { to: "/book", label: "The Book" },
  { to: "/sources", label: "Sources" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-baseline gap-2 overflow-hidden">
          <span className="whitespace-nowrap font-display text-lg font-black tracking-tight text-ink sm:text-xl">
            The Ray Peat Diet
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-ink-3 md:inline">
            recipes &amp; the book
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 font-mono text-sm sm:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3 py-1.5 transition-colors",
                  isActive ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="https://raypeat.wiki"
            target="_blank"
            rel="noreferrer"
            className="ml-1 flex items-center gap-1 rounded-full border-2 border-ink bg-paper px-3 py-1 text-ink-2 shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
          >
            Encyclopedia <span aria-hidden>↗</span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper sm:hidden"
        >
          <span className="font-mono text-lg leading-none">{open ? "×" : "≡"}</span>
        </button>
      </Container>

      {/* Mobile menu panel */}
      {open ? (
        <div className="border-t-2 border-ink bg-paper sm:hidden">
          <Container className="flex flex-col gap-1 py-3 font-mono text-sm">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-2",
                    isActive ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="https://raypeat.wiki"
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center gap-1 rounded-lg border-2 border-ink bg-paper-2 px-3 py-2 text-ink-2"
            >
              Encyclopedia <span aria-hidden>↗</span>
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
