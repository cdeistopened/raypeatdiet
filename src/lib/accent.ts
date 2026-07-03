// Category accent -> Tailwind class bundles. Kept as static strings (not
// dynamically constructed) so Tailwind's scanner can see every class.
export const ACCENT_CLASSES = {
  yellow: {
    bg: "bg-yellow",
    text: "text-ink",
    border: "border-ink",
    chip: "bg-yellow text-ink",
    dot: "bg-yellow",
  },
  violet: {
    bg: "bg-violet",
    text: "text-paper",
    border: "border-ink",
    chip: "bg-violet text-paper",
    dot: "bg-violet",
  },
  teal: {
    bg: "bg-teal",
    text: "text-paper",
    border: "border-ink",
    chip: "bg-teal text-paper",
    dot: "bg-teal",
  },
  navy: {
    bg: "bg-navy",
    text: "text-paper",
    border: "border-ink",
    chip: "bg-navy text-paper",
    dot: "bg-navy",
  },
  orange: {
    bg: "bg-orange",
    text: "text-paper",
    border: "border-ink",
    chip: "bg-orange text-paper",
    dot: "bg-orange",
  },
  red: {
    bg: "bg-red",
    text: "text-paper",
    border: "border-ink",
    chip: "bg-red text-paper",
    dot: "bg-red",
  },
  grey: {
    bg: "bg-grey",
    text: "text-paper",
    border: "border-ink",
    chip: "bg-grey text-paper",
    dot: "bg-grey",
  },
} as const;

export type Accent = keyof typeof ACCENT_CLASSES;
