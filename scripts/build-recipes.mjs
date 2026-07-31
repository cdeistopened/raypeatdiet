// Parses the EncycloPEATia vault's recipes/ category into structured JSON
// consumed by the site. Re-run whenever vault/recipes/ changes:
//   node scripts/build-recipes.mjs
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Relative to this file, so the script survives the directory being moved.
// (It has already broken twice on an absolute path: once in the 2026-07-18
// skill-stack→corpus reorg, once in the 2026-07-29 sites/ consolidation.)
const VAULT_RECIPES = path.resolve(import.meta.dirname, "../../../vault/recipes");
const OUT_DIR = path.resolve(import.meta.dirname, "../src/data");

// Confirmed wiki slug -> category path (from a direct vault filesystem check, 2026-07-03).
// Anything not in this map falls back to a safe category-index link.
const WIKI_SLUG_MAP = {
  gelatin: "substances/foods/gelatin",
  milk: "substances/foods/milk",
  eggs: "substances/foods/eggs",
  sugar: "substances/foods/sugar",
  cream: "substances/foods/cream",
  cheese: "substances/foods/cheese",
  honey: "substances/foods/honey",
  fructose: "substances/foods/fructose",
  sucrose: "substances/foods/sucrose",
  liver: "substances/foods/liver",
  "bone-broth": "substances/foods/bone-broth",
  "powdered-milk": "substances/foods/powdered-milk",
  chocolate: "substances/foods/chocolate",
  "ice-cream": "substances/foods/ice-cream",
  "coconut-oil": "substances/fats/coconut-oil",
  butter: "substances/fats/butter",
  pufa: "substances/fats/pufa",
  coffee: "substances/beverages/coffee",
  "orange-juice": "substances/beverages/orange-juice",
  "mexican-coke": "substances/beverages/mexican-coke",
  thyroid: "substances/hormones/thyroid",
  "randle-cycle": "mechanisms/randle-cycle",
  stress: "concepts/stress",
  "blood-sugar": "concepts/blood-sugar",
  "core-diet-protocol": "protocols/core-diet-protocol",
  "carbs-ranked": "protocols/carbs-ranked",
  "endotoxin-reduction": "protocols/endotoxin-reduction",
  "anti-stress-diet": "protocols/anti-stress-diet",
  "eat-before-bed": "practices/eat-before-bed",
};

const CATEGORY_FALLBACK = {
  substances: "substances",
  mechanisms: "mechanisms",
  concepts: "concepts",
  protocols: "protocols",
  practices: "practices",
};

function wikiUrl(slug) {
  const known = WIKI_SLUG_MAP[slug];
  if (known) return `https://raypeat.wiki/wiki/${known}`;
  return `https://raypeat.wiki/wiki`;
}

// Site-facing recipe categories
const SECTION_TO_CATEGORY = (heading) => {
  const h = heading.toLowerCase();
  if (h.includes("breakfast") || h.includes("cereal")) return "breakfast";
  if (h.includes("ice cream") || h.includes("frozen")) return "ice-cream";
  if (
    h.includes("dessert") ||
    h.includes("sweet") ||
    h.includes("confection") ||
    h.includes("fudge") ||
    h.includes("cookie") ||
    h.includes("bar") ||
    h.includes("slice") ||
    h.includes("cheesecake") ||
    h.includes("custard") ||
    h.includes("jam") ||
    h.includes("brownie") ||
    h.includes("frosting") ||
    h.includes("gummi") ||
    h.includes("gel")
  )
    return "desserts";
  if (h.includes("drink")) return "snacks-drinks";
  if (
    h.includes("snack") ||
    h.includes("dip") ||
    h.includes("spread") ||
    h.includes("protein bite") ||
    h.includes("protein chew") ||
    h.includes("protein bar")
  )
    return "snacks-drinks";
  if (h.includes("pizza") || h.includes("pasta") || h.includes("bread") || h.includes("tortilla"))
    return "pizza-pasta-bread";
  if (h.includes("technique") || h.includes("hack") || h.includes("sourcing"))
    return "technique";
  // meat, liver, main dishes, fish/seafood, poultry, soups, salads/sides, cheese, vegetables, sauces, stock
  return "mains";
};

const CATEGORY_META = {
  breakfast: { label: "Breakfast", accent: "yellow" },
  desserts: { label: "Desserts & Gummies", accent: "violet" },
  "ice-cream": { label: "Ice Cream", accent: "teal" },
  mains: { label: "Mains & Liver", accent: "navy" },
  "pizza-pasta-bread": { label: "Pizza, Pasta & Bread", accent: "orange" },
  "snacks-drinks": { label: "Snacks & Drinks", accent: "red" },
  technique: { label: "Technique & Hacks", accent: "grey" },
};

// Pages rendered as single narrative articles rather than split into recipe cards.
const ARTICLE_ONLY = {
  "ray-peat-pancakes": { category: "breakfast", tier: "verbatim" },
  custard: { category: "desserts", tier: "verbatim" },
  "masa-nixtamalized-corn": { category: "pizza-pasta-bread", tier: "verbatim" },
  "bone-broth-preparation": { category: "mains", tier: "verbatim" },
  "salty-snack-hacks": { category: "snacks-drinks", tier: "verbatim" },
  "honey-diet-fairy-princess-diet": { category: "diet-variants", tier: "diet-variant" },
  "community-recipe-hubs-and-creators": { category: "directory", tier: "directory" },
};

// Pages whose bulleted/numbered lists get split into individual recipe cards.
// Each page IS one category already (unlike the multi-category source-index dumps),
// so the category is assigned directly rather than guessed from in-page headings.
const SYNTHESIS_PAGES = {
  "breakfast-pancakes-and-drinks": "breakfast",
  "gelatin-desserts-and-gummies": "desserts",
  "community-ice-cream-variants": "ice-cream",
  "mains-and-liver-prep": "mains",
  "pizza-pasta-bread-substitutes": "pizza-pasta-bread",
  "snacks-and-drinks": "snacks-drinks",
  "technique-and-life-hacks": "technique",
};

const SOURCE_INDEX_PAGES = {
  "sources/recipeats-full-index": { hub: "ReciPeats", hubUrl: "https://recipeats.org" },
  "sources/slimbirdy-full-index": { hub: "Slimbirdy", hubUrl: "https://slimbirdy.com/ray-peat-recipes" },
  "sources/contra-diet-full-index": { hub: "Contra Diet", hubUrl: "http://www.contradiet.com/cook-book" },
};

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function extractWikiLinks(text) {
  const links = [];
  const re = /\[\[([^\]|]+)(\|[^\]]+)?\]\]/g;
  let m;
  while ((m = re.exec(text))) {
    const raw = m[1].trim();
    const slug = raw.split("/").pop().trim();
    links.push({ label: raw.split("/").pop(), slug, href: wikiUrl(slug) });
  }
  return links;
}

// Rewrite [[wikilink]] / [[wikilink|Display Text]] into plain markdown links
// pointing at raypeat.wiki, so the body can be handed straight to react-markdown.
function resolveWikiLinksToMarkdown(text) {
  return text.replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (_, raw, __, display) => {
    const slug = raw.trim().split("/").pop().trim();
    const label = (display || slug).trim();
    return `[${label}](${wikiUrl(slug)})`;
  });
}

function stripMarkdownLinks(text) {
  // Drop a trailing "([source](url))"-style parenthetical entirely, then
  // convert any remaining inline [label](url) to plain label text.
  return text
    .replace(/\(\[[^\]]*\]\([^)]+\)\)/g, "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\s+([.,;])/g, "$1")
    .trim();
}

function findSourceUrl(text) {
  const m = text.match(/\[([^\]]*)\]\((https?:\/\/[^)]+)\)/);
  return m ? m[2] : undefined;
}

// Known named creators -> a real profile/site to credit them properly.
// Built from the community-hub research pass (2026-07-03). Keys are matched
// as case-insensitive substrings against the raw credit parenthetical.
const CREATOR_LINKS = [
  { match: /danny roddy|daniel rodman/i, name: "Danny Roddy", url: "https://dannyroddy.com" },
  { match: /georgi dinkov|haidut|functionalps|team fps/i, name: "Georgi Dinkov (Haidut)", url: "https://www.functionalps.com" },
  { match: /raw egg national/i, name: "Raw Egg Nationalist", url: "https://x.com/Babygravy9" },
  { match: /peat ?pillman|@peatpill/i, name: "Peat Pillman", url: "https://x.com/PeatPill" },
  { match: /\banabology\b/i, name: "Anabology", url: "https://x.com/anabology" },
  { match: /collagen scientist|celestialbe1ng|\bveronica\b/i, name: "Veronica (Collagen Scientist)", url: "https://x.com/celestialbe1ng" },
  { match: /ivy ham|ivyherbal/i, name: "Ivy Ham", url: "https://www.ivyherbal.com" },
  { match: /b0rn2ruin/i, name: "B0RN2RUIN", url: "https://x.com/B0RN2RUIN" },
  { match: /mineralchief/i, name: "MineralChief", url: "https://x.com/MineralChief" },
  { match: /masienda/i, name: "Masienda", url: "https://masienda.com" },
  { match: /yayla\.de/i, name: "yayla.de", url: "https://www.yayla.de" },
  { match: /nicholas stumphauzer/i, name: "Nicholas Stumphauzer", url: undefined },
  { match: /metabolicsupremacy|metabolic supremacy/i, name: "Metabolic Supremacy", url: undefined },
  { match: /dodie anderson/i, name: "Dodie Anderson", url: undefined },
  { match: /cooking with chris/i, name: "Cooking with Chris", url: undefined },
  { match: /thermobolic/i, name: "Thermobolic", url: "https://x.com/Thermobolic" }, // handle unverified, best-effort match
  { match: /master metabolism/i, name: "Master Metabolism", url: undefined },
  { match: /gnc destroyer/i, name: "GNC DESTROYER", url: undefined },
  { match: /spicegirl/i, name: "spicegirl", url: undefined },
  { match: /cynomel muncher/i, name: "cynomel muncher", url: undefined },
  { match: /chef stefano/i, name: "Chef Stefano's Mom", url: undefined },
  { match: /ray peat hubblybubbly emporium/i, name: "Ray Peat HubblyBubbly Emporium", url: undefined },
  { match: /saturée|saturee/i, name: "Saturée", url: undefined },
];

function resolveCreator(rawCredit) {
  if (!rawCredit) return undefined;
  for (const c of CREATOR_LINKS) {
    if (c.match.test(rawCredit)) return { name: c.name, url: c.url };
  }
  return { name: rawCredit, url: undefined };
}

// Reject parentheticals that are really serving/time/yield metadata, not a credit —
// e.g. "(serves 4)", "(12 min)", "(8 cookies)", "(a named sub-series on ReciPeats)".
const NOT_A_CREDIT = /^\s*(\d|serves?\b|servings?\b|yields?\b|min\b|minutes?\b|hours?\b|pieces?\b|squares?\b|bars?\b|balls?\b|cookies?\b|muffins?\b|chips?\b|nuggets?\b|jars?\b|layered\b|popsicles?\b|both\b|three\b|see \[\[|e\.g\.,|posted directly|credited to|tagged\b|an?\s|the\s)/i;

function cleanCredit(credit) {
  if (!credit) return undefined;
  const trimmed = credit.replace(/^contributor:\s*/i, "").trim();
  if (NOT_A_CREDIT.test(trimmed)) return undefined;
  // Drop a trailing ", serves N" / ", ~1 quart" / ", 14 pancakes" tail riding along with a real name
  return trimmed.replace(/,\s*(?:serves?|yields?|about|approx\.?)?\s*~?[\d½¼¾].*/i, "").trim();
}

// Bold-prefixed lines that matched no card, reported at the end of the build so a
// multi-recipe cross-reference never disappears without the build saying so.
const skipped = [];

function cleanInline(text) {
  return text
    .replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, (_, slug) => slug.split("/").pop())
    .trim();
}

// Parse one markdown body into recipe-card records.
function parseRecipeCards(body, { pageSlug, defaultCategory, tier, hub, hubUrl }) {
  const lines = body.split("\n");
  const cards = [];
  let currentH2 = "";
  let currentH3 = "";
  let buffer = [];

  const SKIP_HEADINGS = new Set(["counter-arguments", "data gaps", "see also", "the base technique"]);

  function flush() {
    const text = buffer.join(" ").trim();
    buffer = [];
    if (!text) return;
    const heading = (currentH3 || currentH2 || "").toLowerCase();
    if (SKIP_HEADINGS.has(heading)) return;

    // Match "- **Title** (credit) — description" or "1. **Title** — description" or "**Title** (credit) — description"
    // The title is [^*]+, not a lazy .+?, so it cannot run past its own closing **.
    // A cross-reference line like "- **A** and **B** — desc" names two recipes documented
    // elsewhere under their own hub ids. A lazy title backtracked across the middle "** and **"
    // and emitted one card literally titled 'A** and **B', which the live index still shows.
    // Those lines are now skipped rather than mangled; the real recipes come from their hubs.
    const m = text.match(/^(?:[-*]|\d+\.)?\s*\*\*([^*]+)\*\*\s*(\(([^)]+)\))?\s*[—-]\s*(.+)$/s);
    if (!m) {
      if (/^(?:[-*]|\d+\.)?\s*\*\*/.test(text)) skipped.push(text.slice(0, 90));
      return;
    }
    const title = m[1].trim();
    const credit = cleanCredit(m[3]?.trim());
    const desc = m[4].trim();

    const sourceUrl = findSourceUrl(desc);
    const cleanDesc = cleanInline(stripMarkdownLinks(desc));
    const category = defaultCategory || SECTION_TO_CATEGORY(currentH3 || currentH2 || "");
    const creator = resolveCreator(credit);

    cards.push({
      id: `${pageSlug.replace(/\//g, "-")}--${slugify(title)}`,
      title,
      blurb: cleanDesc,
      category,
      tier,
      contributor: creator?.name,
      contributorUrl: creator?.url,
      sourceHub: hub,
      sourceUrl: sourceUrl || hubUrl,
      parentPage: pageSlug,
    });
  }

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    const h3 = line.match(/^###\s+(.+)$/);
    if (h2) {
      flush();
      currentH2 = h2[1].trim();
      currentH3 = "";
      continue;
    }
    if (h3) {
      flush();
      currentH3 = h3[1].trim();
      continue;
    }
    if (line.trim() === "") {
      flush();
      continue;
    }
    // New bullet/numbered item starts a fresh card; a bare bold-paragraph also starts fresh
    const isNewItem = /^(?:[-*]\s+\*\*|\d+\.\s+\*\*|\*\*)/.test(line.trim());
    if (isNewItem && buffer.length) flush();
    buffer.push(line.trim());
  }
  flush();
  return cards;
}

// Route-safe id: article/recipe ids feed a flat /recipes/:id route, so any
// slash from a nested vault path (sources/recipeats-full-index) must go.
function sanitizeId(slug) {
  return slug.replace(/\//g, "-");
}

function readVaultFile(relSlug) {
  const full = path.join(VAULT_RECIPES, `${relSlug}.md`);
  const raw = fs.readFileSync(full, "utf8");
  const { data, content } = matter(raw);
  return { data, content };
}

function main() {
  const recipes = [];
  const articles = [];

  // Verbatim + directory + diet-variant single-article pages
  for (const [slug, meta] of Object.entries(ARTICLE_ONLY)) {
    const { data, content } = readVaultFile(slug);
    articles.push({
      id: slug,
      title: data.title || slug,
      tldr: data.tldr || "",
      category: meta.category,
      tier: meta.tier,
      body: resolveWikiLinksToMarkdown(content.trim()),
      wikiLinks: extractWikiLinks(content),
    });
  }

  // Synthesis pages: extract recipe cards AND keep the full article for "read more"
  for (const [slug, category] of Object.entries(SYNTHESIS_PAGES)) {
    const { data, content } = readVaultFile(slug);
    articles.push({
      id: slug,
      title: data.title || slug,
      tldr: data.tldr || "",
      category,
      tier: "community",
      body: resolveWikiLinksToMarkdown(content.trim()),
      wikiLinks: extractWikiLinks(content),
    });
    const cards = parseRecipeCards(content, {
      pageSlug: slug,
      defaultCategory: category,
      tier: "community",
    });
    recipes.push(...cards);
  }

  // Source-index pages: pure recipe-card extraction (no separate article rendering needed
  // beyond the cards themselves, though we still keep an article record for the intro/footer prose)
  for (const [slug, meta] of Object.entries(SOURCE_INDEX_PAGES)) {
    const { data, content } = readVaultFile(slug);
    const id = sanitizeId(slug);
    articles.push({
      id,
      title: data.title || slug,
      tldr: data.tldr || "",
      category: null,
      tier: "source-index",
      body: resolveWikiLinksToMarkdown(content.trim()),
      wikiLinks: extractWikiLinks(content),
    });
    const cards = parseRecipeCards(content, {
      pageSlug: id,
      defaultCategory: null,
      tier: "source-index",
      hub: meta.hub,
      hubUrl: meta.hubUrl,
    });
    recipes.push(...cards);
  }

  // Roll up a credits directory: every named creator + how many recipes we have from them.
  const creatorCounts = new Map();
  for (const r of recipes) {
    if (!r.contributor) continue;
    const key = r.contributor;
    if (!creatorCounts.has(key)) {
      creatorCounts.set(key, { name: key, url: r.contributorUrl, count: 0 });
    }
    creatorCounts.get(key).count += 1;
  }
  const creators = [...creatorCounts.values()].sort((a, b) => b.count - a.count);

  // Hub-level credit even when no individual is named (Slimbirdy, Contra Diet, ReciPeats
  // themselves are creators/curators, not just "sources").
  const hubCounts = new Map();
  for (const r of recipes) {
    if (!r.sourceHub) continue;
    if (!hubCounts.has(r.sourceHub)) hubCounts.set(r.sourceHub, { name: r.sourceHub, url: undefined, count: 0 });
    const entry = hubCounts.get(r.sourceHub);
    entry.count += 1;
    entry.url = entry.url || r.sourceUrl?.split("/").slice(0, 3).join("/");
  }
  const hubs = [...hubCounts.values()].sort((a, b) => b.count - a.count);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, "recipes.json"), JSON.stringify(recipes, null, 2));
  fs.writeFileSync(path.join(OUT_DIR, "articles.json"), JSON.stringify(articles, null, 2));
  fs.writeFileSync(
    path.join(OUT_DIR, "categories.json"),
    JSON.stringify(CATEGORY_META, null, 2)
  );
  fs.writeFileSync(path.join(OUT_DIR, "creators.json"), JSON.stringify({ creators, hubs }, null, 2));

  console.log(`Wrote ${recipes.length} recipe cards, ${articles.length} articles.`);
  const byCategory = {};
  for (const r of recipes) byCategory[r.category] = (byCategory[r.category] || 0) + 1;
  console.log("By category:", byCategory);
  const byTier = {};
  for (const r of recipes) byTier[r.tier] = (byTier[r.tier] || 0) + 1;
  console.log("By tier:", byTier);
  if (skipped.length) {
    console.log(`\nSkipped ${skipped.length} bold lines that are not single recipe entries:`);
    for (const s of skipped) console.log(`  - ${s}`);
  }
}

main();
