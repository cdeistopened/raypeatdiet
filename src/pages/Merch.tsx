import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "@/components/Container";
import { AccentChip, OutlineChip } from "@/components/Chip";
import { MerchArtwork } from "@/components/MerchArtwork";
import { MERCH_CATEGORIES, MERCH_ITEMS, type MerchCategory, type MerchItem } from "@/data/merch";
import { submitLead } from "@/lib/signup";
import { BOOK_META } from "@/data/book";
import { cn } from "@/lib/utils";

export function Merch() {
  const [category, setCategory] = useState<"all" | MerchCategory>("all");
  const [bagIds, setBagIds] = useState<string[]>([]);
  const [lightboxItem, setLightboxItem] = useState<MerchItem | null>(null);
  const [email, setEmail] = useState("");
  const [reserveStatus, setReserveStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [reserveMessage, setReserveMessage] = useState("");

  const visibleItems = useMemo(
    () => (category === "all" ? MERCH_ITEMS : MERCH_ITEMS.filter((i) => i.category === category)),
    [category]
  );

  const bagItems = useMemo(
    () => bagIds.map((id) => MERCH_ITEMS.find((i) => i.id === id)).filter((x): x is MerchItem => Boolean(x)),
    [bagIds]
  );

  const bagTotal = bagItems.reduce((sum, item) => sum + item.priceDollars, 0);

  function toggleBag(id: string) {
    setBagIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setReserveStatus("idle");
  }

  async function submitReservation(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || bagItems.length === 0 || reserveStatus === "submitting") return;
    setReserveStatus("submitting");
    setReserveMessage("");
    try {
      const res = await submitLead({
        email: email.trim(),
        source: "merch-batch-reserve",
        items: bagItems.map((i) => `${i.sku}:${i.title}`),
      });
      setReserveMessage(res.message);
      setReserveStatus("done");
    } catch (err) {
      setReserveMessage(err instanceof Error ? err.message : "Could not reserve right now.");
      setReserveStatus("error");
    }
  }

  return (
    <div className="grain">
      {/* Header */}
      <section className="border-b-2 border-ink bg-paper">
        <Container className="py-12">
          <div className="flex flex-wrap gap-2">
            <AccentChip accent="yellow">Companion Print Shop</AccentChip>
            <OutlineChip>Archival Matte Posters &amp; Kitchen Goods</OutlineChip>
          </div>
          <h1 className="mt-4 font-display text-4xl font-black leading-tight text-ink sm:text-5xl">
            Prints Held From the First Edition
          </h1>
          <p className="mt-3 max-w-2xl font-serif text-xl leading-relaxed text-ink-2">
            We kept the 348-page First Edition of{" "}
            <Link to="/book" className="underline">
              The Elusive Quest for the Ray Peat Diet
            </Link>{" "}
            pure typography on cream paper. Every physiological woodcut, metabolic diagram, and Blake
            plate commissioned alongside the manuscript lives here as a gallery-grade wall print—plus
            a couple of heavy morning-ritual pieces for the kitchen.
          </p>

          {/* Filter pills + Bag counter */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {MERCH_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "rounded-full border-2 border-ink px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wide transition-colors",
                    category === cat.id
                      ? "bg-ink text-paper"
                      : "bg-paper-2 text-ink-2 hover:bg-paper"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <a
              href="#launch-bag"
              className="rounded-full border-2 border-ink bg-yellow px-4 py-1.5 font-mono text-xs font-bold text-ink shadow-hard-sm"
            >
              Launch Bag: {bagItems.length} item{bagItems.length === 1 ? "" : "s"} (${bagTotal})
            </a>
          </div>
        </Container>
      </section>

      {/* Grid */}
      <section className="border-b-2 border-ink bg-paper-2">
        <Container className="py-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const inBag = bagIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border-2 border-ink bg-paper shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:shadow-hard"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group relative aspect-[4/3] w-full overflow-hidden border-b-2 border-ink bg-paper-2 text-left"
                    title="Inspect larger preview"
                  >
                    <MerchArtwork
                      item={item}
                      className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    {item.badge ? (
                      <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink shadow-hard-sm">
                        {item.badge}
                      </span>
                    ) : null}
                    <span className="absolute bottom-2 right-2 rounded border border-ink bg-paper/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink">
                      Zoom ↗
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-3">
                          {item.chapterRef}
                        </span>
                        <h2 className="mt-0.5 font-display text-lg font-black leading-snug text-ink">
                          {item.title}
                        </h2>
                      </div>
                      <span className="shrink-0 font-mono text-base font-bold text-ink">
                        ${item.priceDollars}
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-[11px] font-medium text-red">{item.format}</p>
                    <p className="mt-2.5 flex-1 font-body text-sm leading-relaxed text-ink-2">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2">
                      {item.stripePaymentLink ? (
                        <a
                          href={item.stripePaymentLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 rounded-full border-2 border-ink bg-yellow px-4 py-2 text-center font-display text-xs font-bold text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
                        >
                          Buy Now — ${item.priceDollars} ↗
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleBag(item.id)}
                          className={cn(
                            "flex-1 rounded-full border-2 border-ink px-4 py-2 font-display text-xs font-bold transition-all",
                            inBag
                              ? "bg-ink text-paper shadow-none"
                              : "bg-yellow text-ink shadow-hard-sm hover:-translate-y-0.5"
                          )}
                        >
                          {inBag ? "✓ In Launch Bag" : `Add to Launch Bag ($${item.priceDollars})`}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="rounded-full border-2 border-ink bg-paper px-3 py-2 font-mono text-xs font-semibold text-ink hover:bg-paper-2"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* First Print Run Bag / Checkout Reservation */}
      <section id="launch-bag" className="bg-paper">
        <Container className="py-14">
          <div className="rounded-2xl border-2 border-ink bg-yellow/25 p-6 shadow-hard sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
              <div>
                <AccentChip accent="red">First Print Batch</AccentChip>
                <h2 className="mt-3 font-display text-3xl font-black text-ink">
                  Reserve Your First-Batch Prints
                </h2>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink-2">
                  Physical proof runs for our 18×24 museum-matte posters and mugs are finalized right
                  alongside the book proofs. Pick your prints above to lock first-run pricing (with
                  free sample Chapter 4 PDF included while we clear Printful shipping proofs).
                </p>

                {bagItems.length === 0 ? (
                  <p className="mt-5 rounded-xl border-2 border-dashed border-ink/50 bg-paper p-4 font-mono text-xs text-ink-3">
                    Your launch bag is empty — click &ldquo;Add to Launch Bag&rdquo; on any chart,
                    woodcut, or mug above.
                  </p>
                ) : (
                  <ul className="mt-5 divide-y divide-ink/20 rounded-xl border-2 border-ink bg-paper p-4">
                    {bagItems.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                        <div>
                          <span className="font-display font-bold text-ink">{item.title}</span>
                          <span className="ml-2 font-mono text-[11px] text-ink-3">{item.format}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-ink">${item.priceDollars}</span>
                          <button
                            type="button"
                            onClick={() => toggleBag(item.id)}
                            className="font-mono text-xs text-red underline"
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    ))}
                    <li className="flex items-center justify-between pt-3 font-mono text-sm font-bold text-ink">
                      <span>Estimated subtotal</span>
                      <span>${bagTotal}</span>
                    </li>
                  </ul>
                )}
              </div>

              <div className="rounded-xl border-2 border-ink bg-paper p-5 shadow-hard-sm">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-ink-3">
                  Notify When Checkout Opens
                </div>
                {reserveStatus !== "done" ? (
                  <form onSubmit={submitReservation} className="mt-3 space-y-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border-2 border-ink bg-paper-2 px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-ink"
                    />
                    <button
                      type="submit"
                      disabled={bagItems.length === 0 || reserveStatus === "submitting"}
                      className="w-full rounded-full border-2 border-ink bg-ink px-5 py-3 font-display text-sm font-bold text-paper shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:bg-red disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {reserveStatus === "submitting"
                        ? "Saving reservation..."
                        : bagItems.length > 0
                          ? `Reserve ${bagItems.length} Item${bagItems.length === 1 ? "" : "s"} ($${bagTotal}) →`
                          : "Select an item above first"}
                    </button>
                    {reserveStatus === "error" && reserveMessage ? (
                      <p className="font-mono text-xs font-semibold text-red">{reserveMessage}</p>
                    ) : null}
                    <p className="font-mono text-[11px] text-ink-3">
                      Direct questions:{" "}
                      <a href={`mailto:${BOOK_META.askEmail}`} className="underline">
                        {BOOK_META.askEmail}
                      </a>
                    </p>
                  </form>
                ) : (
                  <div className="mt-3 space-y-3">
                    <p className="font-body text-sm font-medium text-ink">{reserveMessage}</p>
                    <a
                      href={BOOK_META.samplePdfUrl}
                      download="The-Ray-Peat-Diet-Chapter-4-Coffee.pdf"
                      className="inline-block rounded-full border-2 border-ink bg-yellow px-4 py-2 font-display text-xs font-bold text-ink shadow-hard-sm"
                    >
                      Download Free Coffee Chapter PDF ↓
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-ink bg-paper p-5 shadow-hard-lg sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/20 pb-3">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                  {lightboxItem.sku} · {lightboxItem.chapterRef}
                </div>
                <h3 className="font-display text-2xl font-black text-ink">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded-full border-2 border-ink bg-paper-2 px-3 py-1 font-mono text-xs font-bold text-ink hover:bg-ink hover:text-paper"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border-2 border-ink bg-paper-2">
              <MerchArtwork
                item={lightboxItem}
                className="max-h-[60vh] w-full object-contain mx-auto p-2"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs font-bold text-red">{lightboxItem.format}</div>
                <p className="mt-1 max-w-xl font-body text-sm text-ink-2">
                  {lightboxItem.description}
                </p>
              </div>
              {lightboxItem.stripePaymentLink ? (
                <a
                  href={lightboxItem.stripePaymentLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border-2 border-ink bg-yellow px-5 py-2.5 font-display text-sm font-bold text-ink shadow-hard-sm"
                >
                  Buy Now — ${lightboxItem.priceDollars} ↗
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    toggleBag(lightboxItem.id);
                    setLightboxItem(null);
                  }}
                  className="rounded-full border-2 border-ink bg-yellow px-5 py-2.5 font-display text-sm font-bold text-ink shadow-hard-sm"
                >
                  {bagIds.includes(lightboxItem.id)
                    ? "Remove from Launch Bag"
                    : `Add to Launch Bag ($${lightboxItem.priceDollars})`}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
