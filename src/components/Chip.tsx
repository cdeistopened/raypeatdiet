import { cn } from "@/lib/utils";
import { ACCENT_CLASSES, type Accent } from "@/lib/accent";

export function AccentChip({ accent, children }: { accent: Accent; children: React.ReactNode }) {
  const a = ACCENT_CLASSES[accent];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide",
        a.chip
      )}
    >
      {children}
    </span>
  );
}

export function OutlineChip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-ink-2",
        className
      )}
    >
      {children}
    </span>
  );
}

export function TierBadge({ tier }: { tier: string }) {
  if (tier === "verbatim") {
    return <AccentChip accent="yellow">✒ Ray Peat, verbatim</AccentChip>;
  }
  if (tier === "diet-variant") {
    return <AccentChip accent="red">⚑ Community diet variant</AccentChip>;
  }
  if (tier === "source-index") {
    return <OutlineChip>Community recipe hub</OutlineChip>;
  }
  return <OutlineChip>Community-built</OutlineChip>;
}
