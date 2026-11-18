import { useState } from "react";
import { BOOK_META } from "@/data/book";
import { submitLead } from "@/lib/signup";
import { cn } from "@/lib/utils";

interface SampleChapterBoxProps {
  id?: string;
  source?: string;
  selectedEdition?: string;
  compact?: boolean;
  className?: string;
}

export function SampleChapterBox({
  id = "sample",
  source = "book-page-sample",
  selectedEdition = "paperback",
  compact = false,
  className,
}: SampleChapterBoxProps) {
  const [email, setEmail] = useState("");
  const [edition, setEdition] = useState(selectedEdition);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [downloadUrl, setDownloadUrl] = useState<string>(BOOK_META.samplePdfUrl);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || status === "submitting") return;
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await submitLead({
        email: email.trim(),
        source,
        edition,
      });
      setDownloadUrl(res.downloadUrl || BOOK_META.samplePdfUrl);
      setFeedback(res.message);
      setStatus("done");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not unlock right now.");
      setStatus("error");
    }
  }

  return (
    <div
      id={id}
      className={cn(
        "rounded-2xl border-2 border-ink bg-yellow/25 p-6 shadow-hard",
        compact ? "p-5" : "p-6 sm:p-8",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-block rounded-full border-2 border-ink bg-yellow px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-ink">
          Free Sample Chapter
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
          23-page print PDF · pp. 90–104 + Notes
        </span>
      </div>

      <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-ink sm:text-3xl">
        Read Chapter 4: &ldquo;Coffee&rdquo; — Free
      </h3>
      <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-ink-2">
        See the exact First Edition typesetting, verbatim Q&amp;A pacing, mailbag correspondence,
        brewing guide, and numbered endnotes before you order. Drop your email and we&apos;ll unlock
        the instant PDF and send the launch link as soon as paperback and hardcover orders open.
      </p>

      {status !== "done" ? (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {[
              { id: "paperback", label: "Paperback ($24.95)" },
              { id: "hardcover", label: "Hardcover ($34.95)" },
              { id: "kindle", label: "Kindle ($9.99)" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEdition(opt.id)}
                className={cn(
                  "rounded-full border-2 border-ink px-3 py-1 font-semibold transition-colors",
                  edition === opt.id
                    ? "bg-ink text-paper"
                    : "bg-paper text-ink-2 hover:bg-paper-2"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <input
              id={`${id}-email`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="min-w-0 flex-1 rounded-xl border-2 border-ink bg-paper px-4 py-3 font-body text-sm text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-ink"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="whitespace-nowrap rounded-xl border-2 border-ink bg-ink px-6 py-3 font-display text-sm font-bold text-paper shadow-hard-sm transition-transform hover:-translate-y-0.5 hover:bg-red disabled:opacity-60"
            >
              {status === "submitting" ? "Unlocking..." : "Send Coffee Chapter PDF →"}
            </button>
          </div>
          {status === "error" && feedback ? (
            <p className="font-mono text-xs font-semibold text-red">{feedback}</p>
          ) : null}
          <p className="font-mono text-[11px] text-ink-3">
            No spam. Unsubscribe anytime. Questions? Write{" "}
            <a href={`mailto:${BOOK_META.askEmail}`} className="underline">
              {BOOK_META.askEmail}
            </a>
            .
          </p>
        </form>
      ) : (
        <div className="mt-5 rounded-xl border-2 border-ink bg-paper p-4 shadow-hard-sm">
          <p className="font-body text-sm font-medium text-ink">{feedback}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={downloadUrl}
              download="The-Ray-Peat-Diet-Chapter-4-Coffee.pdf"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-yellow px-5 py-2.5 font-display text-sm font-bold text-ink shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Download Chapter 4 PDF (231 KB) ↓
            </a>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs font-semibold text-ink-2 underline"
            >
              Open in browser ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
