export type MerchCategory = "infographics" | "woodcuts" | "plates-goods";

export interface MerchItem {
  id: string;
  sku: string;
  title: string;
  subtitle: string;
  category: MerchCategory;
  format: string;
  priceDollars: number;
  image?: string;
  svgVariant?: "mug" | "tee";
  chapterRef: string;
  description: string;
  badge?: string;
  /** Populate in MERCH-RUNBOOK.md when Printful + Stripe Payment Links are live */
  stripePaymentLink?: string;
}

export const MERCH_CATEGORIES: { id: "all" | MerchCategory; label: string }[] = [
  { id: "all", label: "All items" },
  { id: "infographics", label: "Metabolic Wall Charts" },
  { id: "woodcuts", label: "Descartes & Kahn Woodcuts" },
  { id: "plates-goods", label: "Art Plates & Kitchen Goods" },
];

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: "bundle-wall-charts",
    sku: "RP-SET-CHARTS-18X24",
    title: "Complete 4-Chart Wall Set",
    subtitle: "All four archival 18×24 metabolic diagrams",
    category: "infographics",
    format: "Set of 4 × 18×24 in Archival Matte Prints",
    priceDollars: 98,
    image: "/merch/infographic-3am-glycogen.jpg",
    chapterRef: "Chapters 1, 3, 6, 8 & 11",
    badge: "Save $30",
    description:
      "Commissioned for the book's Second Edition and released early as large-format studio prints: the 3:00 A.M. Liver Glycogen Curve, Liver T3 & Carrot Pipeline, Cholesterol Valve, and Calcium-to-Phosphate Switch.",
  },
  {
    id: "chart-3am-glycogen",
    sku: "RP-CHART-3AM-18X24",
    title: "Why You Wake Up at 3:00 AM",
    subtitle: "Liver Glycogen & Nocturnal Adrenaline Curve",
    category: "infographics",
    format: "18 × 24 in Enhanced Matte Paper",
    priceDollars: 32,
    image: "/merch/infographic-3am-glycogen.jpg",
    chapterRef: "Ch. 11 · Sleep & Sugar",
    description:
      "Empty vs. fed liver glycogen across a single night: how blood sugar drops trigger a 3:00 AM adrenaline and cortisol spike, and why sweet ripe fruit, milk, and salt restore uninterrupted sleep.",
  },
  {
    id: "chart-liver-t3",
    sku: "RP-CHART-T3-18X24",
    title: "Where Active T3 Is Made",
    subtitle: "Glucose, Selenium & Daily Raw Carrot Pipeline",
    category: "infographics",
    format: "18 × 24 in Enhanced Matte Paper",
    priceDollars: 32,
    image: "/merch/infographic-liver-t3-carrot.jpg",
    chapterRef: "Ch. 1 & Ch. 8–9 · Thyroid & Gut",
    description:
      "Maps hepatic T4-to-T3 conversion alongside the raw carrot salad's sweep of endotoxin and excess estrogen through the gut-liver axis.",
  },
  {
    id: "chart-cholesterol-valve",
    sku: "RP-CHART-CHOL-18X24",
    title: "Cholesterol: Shield & Steroid Spillway",
    subtitle: "T3 + Vitamin A + Cholesterol -> Pregnenolone",
    category: "infographics",
    format: "18 × 24 in Enhanced Matte Paper",
    priceDollars: 32,
    image: "/merch/infographic-cholesterol-valve.jpg",
    chapterRef: "Ch. 3 & Ch. 10 · Hormones",
    description:
      "Why serum cholesterol rises when thyroid is too low to turn the spillway—and flows cleanly into pregnenolone, progesterone, and DHEA once T3 and vitamin A are present.",
  },
  {
    id: "chart-calcium-phosphate",
    sku: "RP-CHART-CAL-18X24",
    title: "The Calcium-to-Phosphate Switch",
    subtitle: "Dairy, Broth & PTH Suppression vs. Soft-Tissue Loss",
    category: "infographics",
    format: "18 × 24 in Enhanced Matte Paper",
    priceDollars: 32,
    image: "/merch/infographic-calcium-phosphate.jpg",
    chapterRef: "Ch. 6 · Milk & Bones",
    description:
      "Peat's core calcium paradox drawn clearly: dietary deficiency raises parathyroid hormone, leaching mineral out of bone and depositing it in soft tissue.",
  },
  {
    id: "woodcut-light-flame",
    sku: "RP-WOOD-FLAME-18X24",
    title: "Light to the Inner Flame",
    subtitle: "1662 Woodcut Homage (after Descartes' De Homine)",
    category: "woodcuts",
    format: "18 × 24 in Museum Matte Paper",
    priceDollars: 34,
    image: "/merch/woodcut-light-inner-flame.jpg",
    chapterRef: "Ch. 3 & Ch. 11 · Red Light",
    badge: "Held from 1st Ed.",
    description:
      "Inspired by Descartes' seventeenth-century physiological plates: bright light entering the retina feeds mitochondrial cytochrome oxidase and quiets nocturnal stress.",
  },
  {
    id: "woodcut-respiration",
    sku: "RP-WOOD-RESP-18X24",
    title: "Cellular Respiration vs. Stress Glycolysis",
    subtitle: "Woodblock Study in Oxidative Order",
    category: "woodcuts",
    format: "18 × 24 in Museum Matte Paper",
    priceDollars: 34,
    image: "/merch/woodcut-respiration-vs-stress.jpg",
    chapterRef: "Ch. 2 · Energy Creates Structure",
    description:
      "Contrasts the high-CO2 oxidative furnace of healthy tissue against defensive anaerobic glycolysis and lactate.",
  },
  {
    id: "woodcut-cold-feet",
    sku: "RP-WOOD-FEET-18X24",
    title: "Cold Feet, Racing Mind",
    subtitle: "Peripheral Circulation & Adrenaline Compensations",
    category: "woodcuts",
    format: "18 × 24 in Museum Matte Paper",
    priceDollars: 34,
    image: "/merch/woodcut-cold-feet-racing-mind.jpg",
    chapterRef: "Ch. 1 & Ch. 11 · Warmth & Pulse",
    description:
      "Classical anatomical engraving depicting cold extremities paired with sympathetic vasoconstriction and nighttime wakefulness.",
  },
  {
    id: "woodcut-calcium-paradox",
    sku: "RP-WOOD-KAHN-18X24",
    title: "The Calcium Paradox Loop",
    subtitle: "After Fritz Kahn's Der Mensch als Industriepalast",
    category: "woodcuts",
    format: "18 × 24 in Museum Matte Paper",
    priceDollars: 34,
    image: "/merch/woodcut-calcium-paradox-loop.jpg",
    chapterRef: "Ch. 6 · Calcification & Dairy",
    description:
      "Schematic engraving in the Weimar educational poster tradition showing the hormonal feedback loop between parathyroid hormone, kidney loss, and arterial mineral.",
  },
  {
    id: "plate-riding-tiger",
    sku: "RP-ART-TIGER-18X24",
    title: "Riding the Tiger (Unlettered Cover Art)",
    subtitle: "First Edition Homage to Blake's Albion Rose & The Tyger",
    category: "plates-goods",
    format: "18 × 24 in Fine Art Giclée Print",
    priceDollars: 38,
    image: "/merch/art-riding-the-tiger.jpg",
    chapterRef: "Preface · Full Textless Edition",
    badge: "Signature Print",
    description:
      "The full unlettered cover painting: Raymond Peat with a white coffee mug astride William Blake's Tyger against an Albion Rose sunburst.",
  },
  {
    id: "plate-blake-tyger",
    sku: "RP-ART-BLAKE-12X18",
    title: "William Blake's The Tyger (Plate 42, 1794)",
    subtitle: "Songs of Experience — Archival Public Domain Reproduction",
    category: "plates-goods",
    format: "12 × 18 in Cream Cotton Archival Print",
    priceDollars: 28,
    image: "/merch/art-blake-tyger-1794.jpg",
    chapterRef: "Colophon & Preface Epigraph",
    description:
      "Peat wrote his master's thesis on William Blake and quoted \"Energy is Eternal Delight\" across fifty years of lectures. Restored print on warm cream cotton stock.",
  },
  {
    id: "goods-coffee-mug",
    sku: "RP-MUG-BREAKFAST-11OZ",
    title: "Coffee, Milk & Orange Juice Diner Mug",
    subtitle: "\"Three Hours for Breakfast\" — Riso Type Edition",
    category: "plates-goods",
    format: "11 oz Heavy Ceramic Mug · Obsidian & Gold Ink",
    priceDollars: 22,
    svgVariant: "mug",
    chapterRef: "Ch. 4 · p. 91",
    description:
      "Thick-walled ceramic coffee mug set in Archivo Black & JetBrains Mono, quoting p. 91: coffee shouldn't be used as speed; it should be used as a food.",
  },
  {
    id: "goods-energy-tee",
    sku: "RP-TEE-STRUCTURE-IVORY",
    title: "Energy Creates Structure Heavyweight Tee",
    subtitle: "Unbleached Ivory Comfort Colors 1717 · Back Chart + Chest Mark",
    category: "plates-goods",
    format: "6.1 oz Ring-Spun Cotton · Unisex S–XXL",
    priceDollars: 34,
    svgVariant: "tee",
    chapterRef: "Ch. 2 · p. 39",
    description:
      "Heavy garment-dyed cream cotton tee featuring the Riso stamp on the left chest and Peat's foundational axiom across the back.",
  },
];
