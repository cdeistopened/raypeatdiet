interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FALLBACK_PDF = "/book/sample-chapter-coffee.pdf";

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  let parsed: Record<string, unknown> = {};
  if (typeof req.body === "string") {
    try {
      parsed = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      res.status(400).json({ error: "Invalid JSON payload." });
      return;
    }
  } else if (req.body && typeof req.body === "object") {
    parsed = req.body as Record<string, unknown>;
  }

  const email = typeof parsed.email === "string" ? parsed.email.trim().toLowerCase() : "";
  const source = typeof parsed.source === "string" ? parsed.source.slice(0, 60) : "raypeatdiet.com";
  const edition = typeof parsed.edition === "string" ? parsed.edition.slice(0, 40) : undefined;
  const items = Array.isArray(parsed.items)
    ? parsed.items.filter((x): x is string => typeof x === "string").slice(0, 20)
    : undefined;

  if (!EMAIL_RE.test(email) || email.length > 254) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }

  console.log(
    JSON.stringify({
      event: "raypeat_book_merch_signup",
      email,
      source,
      edition: edition ?? null,
      items: items ?? null,
      at: new Date().toISOString(),
    })
  );

  // Best-effort forward to shared subscriber store on raypeat.wiki (never blocks reader download)
  let forwarded = false;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const upstream = await fetch("https://raypeat.wiki/api/book/notify", {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source, edition, items }),
    });
    forwarded = upstream.ok;
  } catch (err) {
    console.warn("[book-signup] upstream notify skipped:", err instanceof Error ? err.message : String(err));
  } finally {
    clearTimeout(timer);
  }

  res.status(200).json({
    ok: true,
    forwarded,
    downloadUrl: FALLBACK_PDF,
    message: items?.length
      ? "Reservation logged — we'll email your print-batch link as soon as the proofs clear, and Chapter 4 ('Coffee') is ready below."
      : "You're on the list for release updates, and your print-typeset copy of Chapter 4 ('Coffee') is unlocked below.",
  });
}
