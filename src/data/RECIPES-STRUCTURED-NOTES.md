# recipes-structured.json — build notes

**279 records. 50 `matrix`, 229 `card`.** Built 2026-07-29 from the four sources in descending
quality order. `recipes.json` (the 251-entry index the live site renders) was not touched.

The shape is the `RECIPE` object from `_wireframes-recipe-matrix-20260729.html`, plus five fields
the wireframe didn't need: `section`, `servesNote`, `steps`, `scalable`, and `source`.

---

## Counts

| | records | matrix | card |
|---|---|---|---|
| **1. `Personal/Vitality/peat-family-recipes-20260503.md`** | 39 | **16** | 23 |
| **2. Contra Diet full index** | 67 | **24** | 43 |
| **2. ReciPeats full index** | 48 | 3 | 45 |
| **2. Slimbirdy full index** | 60 | 0 | 60 |
| **3. Vault synthesis + verbatim-Peat pages** | 65 | 7 | 58 |
| **Total** | **279** | **50** | **229** |

- **228 of 279 records join to an existing `recipes.json` id**, so the two files can be merged on
  `id`. 51 records are new (all of source 1, plus genuine recipes the index had missed).
- 23 index entries are deliberately *not* carried over — see [What was excluded](#what-was-excluded).
- 4 records were deduped away entirely.
- **22 records are tagged `verbatim-peat`** — Peat's own words, not community adaptation.
- **117 records are `scalable: true`** (at least one real quantity, so the serves/units controls do
  something). **162 are `scalable: false`** — the ingredient column is bare names because the source
  gave no amounts. **The site must hide the serves and units controls when `scalable` is false**,
  or they will silently do nothing.
- 63 records have `steps: []` — the source gave an ingredient list and no method at all. 60 of
  those 63 are Slimbirdy.

---

## The matrix rule as actually applied

The wireframe's grammar is strict, and it decides `matrix` vs `card` on its own. A record is
`matrix` only if **both** hold:

1. **A valid partition.** Concatenating `stages[*].enters` in stage order reproduces
   `ingredients[*].id` in order, exactly and completely. Every ingredient enters at exactly one
   stage. This is machine-verified for all 50 matrix records — the build asserts it and fails loudly.
2. **Three or more stages.** A two-column matrix is a degenerate rendering of a two-step list, so
   those became cards. This demoted 5 records the ReciPeats pass had marked matrix (Buttermilk Masa
   Pancakes, Golden Smoothie, ReciPeats French Toast, Syrniki, Café con Leche) and it is the single
   biggest reason otherwise-good recipes are cards.

**Quantities are deliberately *not* a matrix requirement.** Four matrix records have no quantities
at all (Cod Fried in Butter, Masa Harina Atole, Danny Roddy's Oat Bran Pancakes, Corn Tortilla Pizza
Crust) because the stage mapping is the format's real payload and those four have genuine ordered
stages. `scalable: false` is how the site knows to hide the scaling controls instead.

**Consequences that showed up in practice, exactly as the wireframe predicted:**

- **Ingredient order is a function of the method, not of type or amount.** Charlie's French Toast
  lists bread first; the record lists eggs first, because the custard is whisked before the bread is
  soaked. Same inversion in Liver in Butter with Onions and Sunday Roast.
- **The fold-in rule does real work.** Vanilla Custard Ice Cream has eight method sentences and four
  stages, because "stream the hot milk into the yolks," "return to the pot," "strain," "chill," and
  "churn" introduce no new ingredient and collapse into the labels around them.
- **Bakes and assemblies genuinely go thin.** Cod Baked in Butter, Meatloaf, Baked Light Custard,
  Hollandaise, and every Slimbirdy confection are cards because everything enters at once. That is
  the format working, not failing.
- **A stage with nothing new can kill a matrix.** Liver in Butter with Onions is a card only because
  butter and onion enter together and the liver sear that follows introduces nothing — leaving two
  bands. Same for Bacon Preparation and Pork Rinds in Coconut Oil.

### The five best matrix showcases

1. **Shrimp Scampi** (`family--shrimp-scampi`) — 6 stages, 8 ingredients, the widest clean partition
   in the corpus. Butter → garlic 30 s → shrimp 1 min a side → wine reduce 1 min → off-heat lemon
   and salt → rice and parmesan. Every stage has a real duration or a real doneness cue.
2. **Beef Stew with Potatoes** (`family--beef-stew-with-potatoes`) — the wireframe's own worked
   example, carried through verbatim including its `activeMin: 25` / `totalMin: 150`. 5 stages,
   9 ingredients, 90-minute and 30-minute timers.
3. **Cheese Soufflé** (`family--cheese-souffle`) — proof a *bake* can suit the format when it is
   genuinely sequential. Roux → milk → cheese off-heat → yolks one by one → whites folded. Five
   perfectly disjoint bands.
4. **Coconut Oil Ice Cream, no machine** (`family--coconut-oil-ice-cream-no-machine`) — Peat's own,
   and the emulsion technique is the whole recipe: warm egg + sugar + oil blended to an emulsion,
   then powdered milk, then milk to fill, then flavour. The matrix makes the temperature-matching
   step impossible to skim past.
5. **Double-Fried Bacon** (`family--double-fried-bacon`) — the most counterintuitive Peat prep in
   the corpus, and only three stages, which is exactly why it reads well: fry and *discard the fat*
   → refry in coconut oil → salt. The format makes the discard step structural rather than a footnote.

Runners-up worth knowing about: **Winter Beef Stew** (Contra Diet's sibling to Charlie's, with
gelatin/butter/cream as three named thickener options), **Chicken Fricassee** (an overnight defat
step inside a 4-stage partition), and **Valentine's Day Strawberry Gummies** (two parallel
preparations that meet in stage 3 — the only record of that shape).

---

## The never-invent rule: what it cost

Every quantity in the file was machine-checked against its cited source line. **396 quantities
checked; 396 confirmed present in the source** (4 flagged by the checker turned out to be numbers
the source spells out in words — "four eggs," "two cups spelt," "a raw egg yolk," "a tablespoon of
gelatin").

**One fabricated quantity was caught and removed.** `snacks-and-drinks--gelatin-in-coffee` had
`2 tbsp cold water`; the source says *"a few tablespoons of cold water."* Now `qty: null` with the
source's own wording in the note. This is the exact failure mode the rule exists to prevent, and it
got through a hand pass — the automated check is what caught it. **Keep that check in the build.**

### Records downgraded to `card` for missing data

Not an exhaustive list of the 229 cards — these are the ones where the *source itself* flags the
gap, and where a reader might reasonably expect more:

| Record | What's missing |
|---|---|
| **All 5 verbatim-Peat pages** — Pancakes, Custard, Bone Broth, Masa, Salty Snacks | Peat gave no quantities for any of them, and the vault pages say so explicitly. Pancakes: no egg-to-powder ratio. Custard: no ratios, no method, not even baked-vs-stovetop. Bone Broth: no time or temperature. These are the highest-authority records in the file and the thinnest. |
| `masa-nixtamalized-corn--peats-experiment` | **Not a recipe at all.** Peat naming an ingredient he was testing. Tagged `not-a-recipe`; carried because it is one of the five verbatim pages. |
| `family--fresh-mozzarella` | Source explicitly declines to reproduce the method ("too long to reproduce here") and gives inputs only. Tagged `method-incomplete`. |
| `family--bone-broth-weekly-cycle` | Has quantities, but the method is a spec list, not an ordered sequence — staging it would have meant inventing an order for a pot everything goes into at once. |
| **All 60 Slimbirdy records** | **Zero quantities anywhere in that source, and 58 of 60 have no method either.** They are honest ingredient lists and nothing more. See the warning below. |
| `mains-and-liver-prep--masa-harina-liver-and-onions` | The source's own words: "remains a technique note rather than a fully sourced named recipe." |
| `community-ice-cream-variants--condensed-milk-method` | Named as a technique with no method or quantities given. |
| 8 pasta/bread substitutes (Rice Noodles, Gnocchi, Japchae, Cassava Flour, Heritage Wheat, Injera, Ugali, Congee) | Product and ingredient recommendations, not recipes. `steps: []` on several. Tagged `substitution` so they can be filtered out of a recipe grid. |

### ⚠ Slimbirdy is a quality cliff

60 of 279 records — 21% of the file — come from a source that gives **no quantities and, in 58
cases, no method**. A record like *"Coconut Ice Cream — coconut cream, maple syrup, vanilla,
coconut oil"* is a faithful transcription and not a usable recipe. They are all
`scalable: false`, all `layout: "card"`, and all tagged `slimbirdy`.

**Recommendation: don't ship these in the main recipe grid.** Either gate them behind a "community
index" view or drop the source. They also skew the corpus editorially — Slimbirdy is built around
sweetened collagen-fortified confections (fudge, protein bars, "protein bites"), a genre much
closer to a health-food snack aisle than to Peat's dairy-fruit-gelatin baseline. The source index's
own counter-arguments section says as much.

---

## Deduplication

The four sources overlap heavily; the July 2026 family cookbook is almost entirely curated from the
other three.

**Merged away (4 records).** ReciPeats carries one-line summaries of four recipes Contra Diet
documents in full with quantities. The ReciPeats record was dropped and its file added to the
surviving record's `source.also`, with the ReciPeats credit preserved in `source.attribution`:

- French Toast · New England Clam Chowder · Oyster Stew · Chicken Fricassee
  (all → `sources-contra-diet-full-index--*`, all credited to Dodie Anderson on ReciPeats)

**Deliberately kept as separate records** — same dish, materially different published specs, and
merging would have destroyed information:

- **Peat's coconut-oil ice cream, three times.** `family--coconut-oil-ice-cream-no-machine`
  (1 egg, 1 cup sugar, 1 cup oil, ½ cup powdered milk, milk to fill),
  `sources-contra-diet-full-index--quick-coconut-oil-ice-cream` (1 egg + 1 yolk, 1 cup sugar,
  1 cup oil, 2 cups milk, **no powdered milk**), and
  `sources-recipeats-full-index--ray-peat-s-coconut-oil-ice-cream`. These are three circulating
  restatements of one Peat recipe that disagree on the powdered milk — which the family file says is
  what makes it "freeze without crystallizing." **Worth a human call on which is canonical.**
- **Carrot salad, three times.** Charlie's (`family--carrot-salad`), Contra Diet's — retitled
  *"Carrot Salad (Contra Diet version)"* to stop the collision — and Danny Roddy's
  (`mains-and-liver-prep--danny-roddy-carrot-salad`). Different dressings, different cuts. The vault
  page is explicit that Roddy's dressing is his popularization, not a Peat instruction.
- **French toast twice, marshmallows twice, bacon twice.** Charlie's family versions have their own
  quantities and Peat spin; the hub versions differ. Cross-linked via `source.also`.

**Source 4 (`ray-peat-family-cookbook-20260703.md`) contributed no new records.** It is a curated,
quantity-free prose retelling of sources 2 and 3 — every entry already existed upstream with better
data. It is recorded in `source.also` on the ~40 records it covers, so the cookbook's editorial
selection is still queryable ("what made the family cut?").

---

## What was excluded

**23 `recipes.json` index entries are not in this file.** Every one is accounted for:

- **7 commercial brand entries are not recipes.** Häagen-Dazs, Straus Family Creamery, Van
  Leeuwen/McConnell's, Blue Bunny/Breyers, Alden's/Jeni's, and `technique--ice-cream-brand-shortlist`
  are a carrageenan-free shopping list. They belong on a buying-guide page, not in a recipe array.
- **6 are index parsing artifacts.** The existing index split `**X** and **Y**` prose into single
  malformed entries — e.g. `mains-and-liver-prep--winter-beef-stew-meatloaf-with-sun-dried-tomatoes-chicken-fricassee-and-calves-l`
  and `gelatin-desserts-and-gummies--peaty-gelatin-flan-and-haytali`. These are cross-references to
  recipes documented elsewhere; the real recipes are all present under their hub ids. **The live
  index has this bug — worth fixing there too.**
- **`gelatin-desserts-and-gummies--the-gelatin-diaries`** is the name of a recipe *series* on
  ReciPeats (Crimson Crystal Dessert, 7-Up Salad, Peachy Berry Mold…), not a recipe. None of its
  members were ever retrieved.
- **`sources-recipeats-full-index--the-coco-nuke`** is tagged non-food on its own source page — a
  supplement-timing protocol (B-vitamins, then coconut oil, then activated charcoal).
- **8 are cross-references or duplicates** already covered under a hub id (ReciPeats' Orange Julius
  pointer; the snacks page's café con leche, Nature's Gatorade, cold brew, raw-egg sterilisation;
  the breakfast page's buttermilk masa and "Milkshake That Peated the World"; the ice-cream page's
  meringue method).

**Also excluded from source 1, deliberately, with the source's own reasoning:**

- **Migraine-Abort Protocol** — the source says "Not a recipe, but a Peat-specific intervention."
- **William Brown Experiment (1936)**, **Budd's 1857 diabetes cure** — historical daily rations Peat
  cited, not preparations.
- **Blake College Wheat Germ Biscuit** — the source states outright: *"Proportions not in corpus."*
  Carrying it would have meant inventing the entire recipe.
- **Energy Restoration Protocol**, **Peat's 1% milk + butter + hydrogenated coconut oil stack**,
  the Universal Peat Swap Rules table, the Kids' Adapted Versions table, the sourcing strategy and
  wishlist sections — protocols, formulas, and project notes.
- **The Honey Diet / Fairy Princess Diet page** — a community *protocol*, and its own page opens by
  warning it is "NOT Ray Peat's own teaching."
- **The running "Peaty snacks" list** — eleven ungrounded snack ideas in one sentence, explicitly
  "not individually sourced beyond the aggregate."

Two protocol-shaped records **were** kept, because they have real quantities and a real method and
Charlie's own file files them as preparations: `family--aspirin-in-warm-water` and
`family--eggshell-calcium`. Both tagged `protocol` / `not-a-dish` so they can be filtered.

---

## Things a human should check

1. **Which coconut-oil ice cream is canonical?** Three versions of Peat's own recipe disagree on
   whether powdered milk is in it. The family file quotes him saying the powdered milk is *why* it
   works without a machine; Contra Diet's version omits it entirely. This is the flagship recipe of
   the whole project.
2. **The Bulgarian Bioenergetic Burger has two irreconcilable fat figures.** 1 Tbsp refined coconut
   oil (ReciPeats, directly sourced) vs. 40 g *hydrogenated* coconut oil (an earlier community
   restatement). The vault page flags the conflict and never resolves it. The record carries the
   better-sourced figure; the other is still unreconciled.
3. **An arithmetic gap in Charlie's marshmallow recipe.** The ingredient line says *"1 cup cold
   water (split)"* but the method uses ½ cup for the bloom and ¼ cup for the syrup — ¾ cup. The
   remaining ¼ cup is unaccounted for. Recorded as 1 cup with the split in the note; someone who has
   made these should say which number is right.
4. **Optional ingredients with no stated entry point.** Where an optional ingredient appears in the
   list but never in the method, it was placed in the most plausible band and the note says
   "optional." Affects German Pancake (the 1 tbsp sugar — the method never mentions it), Contra
   Diet's Milkshake (the optional gelatin), Baked Omelet (the bacon), Clam Chowder (the onion).
   These placements are inferred, not sourced.
5. **`family--beef-stew-with-potatoes` carries `activeMin: 25` and `totalMin: 150` from the
   wireframe.** The 150 sums the source's stated times; the 25 is an editorial estimate that isn't
   in the source. Everywhere else, `activeMin` and `totalMin` are set only from times the source
   actually states, so this one record is inconsistent with the rest — kept because it is the
   approved reference implementation.
6. **Duration ranges are stored as the lower bound.** "18–22 min" → `dur: 1080`, with the full
   range preserved in the stage's `hint`. Fine for a timer, lossy if anything else consumes `dur`.
7. **Category vocabulary is inherited from `recipes.json`, warts included.** Seven values, and
   `mains` is a catch-all that swallows kitchen staples — Homemade Ricotta, Gelatinous Stock, and
   Basic Mushroom Preparation are all `mains`. The new `section` field carries each source's own
   section heading (Breakfast / Lunch / Dinner / Staples / Channels / Peat-Original / Cheese /
   Vegetables / Drinks…) and is the better axis for browsing.
8. **Contra Diet yielded 67 records against a source header claiming "52 retrieved in full."** The
   markdown has more bold entries than its own header counts. All 67 were verified against a real
   bold-titled entry at the cited line; the header undercounts.

---

## Build invariants (assert these on any rebuild)

```
1. every id unique
2. layout == "matrix"  ->  flatten(stages[*].enters) == ingredients[*].id, exactly and in order
3. layout == "matrix"  ->  len(stages) >= 3
4. layout == "card"    ->  stages == []
5. every source.file exists; every source.line is in range
6. the cited line's own bold/heading title matches the record title
7. every non-null qty appears in the cited source window (words count: "four" == 4)
8. scalable == any(ingredient.qty is not None)
```

Invariants 6 and 7 both caught real errors in this build, none of which were visible to a hand review:

- **4 mis-citations.** Apple Snow, Oysters and Marmalade each pointed at a *different* recipe whose
  ingredient list happened to contain their title word ("marmalade" appears as an optional
  ingredient inside Orange Jello, four dozen lines above the real Marmalade entry). Strawberry Milk
  pointed at Strawberry Milkshake Breakfast. In all four the record's *content* was correct — only
  the line was wrong, which is exactly the kind of error that silently breaks a provenance claim.
- **1 fabricated quantity**, described above.

Implement invariant 6 as a **token-subset** test, not a substring test: the source label's
significant tokens must be a subset of the record title's, or vice versa, or overlap ≥60%. A plain
substring test misses all four mis-citations above. Two records are known-benign exceptions and
should be allowlisted — `gelatin-desserts-and-gummies--creamy-custard` (shares line 40 with
Homemade Custard Easy Style; both custards are described in one sentence) and
`mains-and-liver-prep--liver-milk-soak` (cites a bolded prose passage, not an entry heading).

**Normalise unit casing and aliases before computing `metric`.** The first build pass silently
skipped 9 conversions because the unit strings were `Tbsp`, `liter`, `quart`, and `dl` rather than
the canonical `tbsp`, `l`, `qt`, `dl`. Canonical set now in use: `lb oz g mg cup tbsp tsp qt pint
gal l ml dl` plus the deliberately-unconvertible count units `slice clove strip stick glass
container` and `""`. 311 of 396 quantities carry a metric value; the rest are counts.

---

## Field reference

```jsonc
{
  "id": "family--beef-stew-with-potatoes",   // joins to recipes.json where the record existed there
  "title": "Beef Stew with Potatoes",
  "subtitle": "…",                            // one line, from the source only; null if none
  "layout": "matrix" | "card",
  "category": "mains|desserts|breakfast|snacks-drinks|ice-cream|pizza-pasta-bread|technique",
  "section": "Dinner",                        // the source's own section heading
  "baseServes": 4,                            // integer only if the source states a plain count
  "servesNote": "Serves 4–6",                 // verbatim, when it isn't a plain number
  "activeMin": 25, "totalMin": 150,           // only from stated times; null otherwise
  "vessel": "Heavy pot or Dutch oven",
  "setup": "…",                               // the black setup bar in the wireframe
  "scalable": true,                           // COMPUTED. false -> hide the serves/units controls
  "ingredients": [                            // ORDERED BY FIRST USE — never by type or amount
    { "id": "beef", "qty": 2, "unit": "lb",
      "metric": { "q": 907, "u": "g" },       // COMPUTED, exact dimensional conversion only
      "item": "beef chuck", "note": "cubed 1.5 in" }
  ],
  "steps": ["…"],                             // the source's method, near-verbatim. [] if none given
  "stages": [                                 // matrix only; [] on cards
    { "name": "brown the beef, in batches", "dur": 600,
      "hint": "then set it aside", "enters": ["fat","beef"] }
  ],
  "source": { "file": "Personal/Vitality/peat-family-recipes-20260503.md",  // relative to ~/Root
              "line": 159, "attribution": "Charlie Deist, Peat Family Recipe Collection",
              "hub": null, "url": null, "also": ["…"] },   // `also` = the other places it appears
  "peatSpin": "…",                             // Peat-specific rationale, from the source only
  "tags": ["family-recipe","dinner","beef","gelatin"]
}
```

**`metric` is computed, never transcribed.** Only exact same-dimension conversions are applied
(lb→g, oz→g, cup/tbsp/tsp/qt/pint→ml, gal→l). Count units — "1 onion," "4 cloves," "8 slices" —
get `{q: null, u: ""}`. No density assumptions were made, so butter is converted to millilitres,
not grams.

**Useful tags for filtering:** `verbatim-peat` (22 records — Peat's own words) · `no-quantities` ·
`method-incomplete` · `not-a-recipe` · `protocol` · `substitution` · `joke` · `slimbirdy` ·
`reference-example` (the wireframe's worked example).
