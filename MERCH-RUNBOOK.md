# Ray Peat Print Shop & Merch Fulfillment Runbook

Every image preview in [`public/merch/`](public/merch/) maps to a high-resolution print master on disk. Right now `/merch` runs in **First-Batch Reservation** mode (collecting email + SKU selections via `/api/book-signup` -> `raypeat.wiki/api/book/notify`), and instantly upgrades each card to **1-click checkout** when `stripePaymentLink` is populated in [`src/data/merch.ts`](src/data/merch.ts).

## Source Print Masters

Root folder: `/Users/charliedeist/Root/Creative Intelligence Agency/corpus/Ray Peat/projects/the-ray-peat-diet/`

| Web Preview (`public/merch/`) | SKU | Print Master Source | Printful Product Spec |
|---|---|---|---|
| `infographic-3am-glycogen.jpg` | `RP-CHART-3AM-18X24` | `kdp-package-20261027/illustrations-held-for-v2/infographics/ch11-3am-glycogen-curve.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `infographic-liver-t3-carrot.jpg` | `RP-CHART-T3-18X24` | `kdp-package-20261027/illustrations-held-for-v2/infographics/ch01-ch08-liver-t3-conversion-pipeline.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `infographic-cholesterol-valve.jpg` | `RP-CHART-CHOL-18X24` | `kdp-package-20261027/illustrations-held-for-v2/infographics/ch03-cholesterol-valve-spillway.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `infographic-calcium-phosphate.jpg` | `RP-CHART-CAL-18X24` | `kdp-package-20261027/illustrations-held-for-v2/infographics/ch06-calcium-phosphate-ratio-switch.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `woodcut-light-inner-flame.jpg` | `RP-WOOD-FLAME-18X24` | `kdp-package-20261027/illustrations-held-for-v2/descartes-woodcuts/ch03-ch11-light-to-inner-flame.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `woodcut-respiration-vs-stress.jpg` | `RP-WOOD-RESP-18X24` | `kdp-package-20261027/illustrations-held-for-v2/descartes-woodcuts/ch02-cellular-respiration-vs-stress-glycolysis.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `woodcut-cold-feet-racing-mind.jpg` | `RP-WOOD-FEET-18X24` | `kdp-package-20261027/illustrations-held-for-v2/descartes-woodcuts/ch01-ch11-cold-feet-racing-mind.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `woodcut-calcium-paradox-loop.jpg` | `RP-WOOD-KAHN-18X24` | `kdp-package-20261027/illustrations-held-for-v2/descartes-woodcuts/ch06-fritz-kahn-calcium-paradox-loop.jpg` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `art-riding-the-tiger.jpg` | `RP-ART-TIGER-18X24` | `cover/tiger-revision-a-20261028.png` | Enhanced Matte Paper Poster (in) — `18×24"` |
| `art-blake-tyger-1794.jpg` | `RP-ART-BLAKE-12X18` | `../../app/public/book/tyger-plate.jpg` | Enhanced Matte Paper Poster (in) — `12×18"` |
| SVG (`RP-MUG-BREAKFAST-11OZ`) | `RP-MUG-BREAKFAST-11OZ` | Export wrap print file (`2475×1155 px` at 300 DPI) from the SVG badge | Printful White Glossy Mug `11 oz` |
| SVG (`RP-TEE-STRUCTURE-IVORY`) | `RP-TEE-STRUCTURE-IVORY` | Export chest mark + back typography lockup (`4500×5400 px` transparent PNG) | Printful Unisex Garment-Dyed Heavyweight Tee (Comfort Colors `1717`, Ivory) |

## Activating Live Checkout (When Printful Proofs Clear)

1. Upload the 300 DPI masters into Printful, order one physical poster sample + mug proof (`keeping-one-cow/poster/SHOP-RUNBOOK.md` notes upscaling/300 DPI checklist).
2. Create Stripe Payment Links (with shipping address collection enabled) for each SKU or connect Printful <-> Stripe via Zapier/Shopify Buy Button.
3. Paste each `https://buy.stripe.com/...` URL into `stripePaymentLink` on the corresponding object in `src/data/merch.ts` and push `main` to `origin`.
