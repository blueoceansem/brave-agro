import { cn } from "@/lib/utils";

/** Dashed field-plot outlines used as section background, as in the reference site. */
export function FieldLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMid slice"
      className={cn("field-lines pointer-events-none absolute inset-0 size-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeDasharray="7 7"
    >
      <path d="M470 60 L780 20 L810 330 L520 380 Z" />
      <path d="M800 18 L1100 -20 L1180 250 L830 300 Z" />
      <path d="M520 400 L650 380 L640 640 L480 700 Z" />
      <path d="M660 370 L1010 430 L960 720 L640 660 Z" />
      <path d="M1120 -10 L1460 120 L1440 420 L1200 260 Z" />
      <path d="M1040 440 L1440 560 L1440 760 L990 720 Z" />
      <path d="M-40 120 L300 60 L360 420 L-20 470 Z" />
    </svg>
  );
}
