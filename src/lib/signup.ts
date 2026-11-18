export interface LeadPayload {
  email: string;
  source: string;
  edition?: string;
  items?: string[];
}

export interface LeadResponse {
  ok: boolean;
  downloadUrl: string;
  message: string;
}

const ENDPOINTS = ["/api/book-signup", "https://raypeat.wiki/api/book/notify"];

export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  let lastError: Error | null = null;

  for (const endpoint of ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        downloadUrl?: string;
        download?: string;
        message?: string;
      };
      if (!res.ok) {
        lastError = new Error(data.error || "Please check your email address.");
        // Validation errors (400) should surface immediately without fallback
        if (res.status >= 400 && res.status < 500) {
          throw lastError;
        }
        continue;
      }
      return {
        ok: true,
        downloadUrl: data.downloadUrl || data.download || "/book/sample-chapter-coffee.pdf",
        message:
          data.message ||
          "You're on the list, and your copy of Chapter 4 ('Coffee') is ready below.",
      };
    } catch (err) {
      if (err instanceof Error && err === lastError) {
        throw err;
      }
      lastError = err instanceof Error ? err : new Error("Network error");
    }
  }

  throw lastError ?? new Error("Unable to submit right now. You can also email askray@raypeat.wiki.");
}
