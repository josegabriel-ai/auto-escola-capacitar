import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "btn-shine group inline-flex items-center justify-center gap-2 rounded-full font-display text-sm font-bold tracking-wide transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0 active:scale-[0.98]";

export const btn = {
  highlight: cn(
    base,
    "bg-accent px-7 py-4 text-accent-foreground shadow-glow hover:-translate-y-1 hover:shadow-[0_24px_50px_-12px_color-mix(in_oklab,var(--accent)_80%,transparent)]",
  ),
  outlineLight: cn(
    base,
    "border border-primary-foreground/35 px-7 py-4 text-primary-foreground backdrop-blur-sm hover:-translate-y-1 hover:border-accent hover:text-accent",
  ),
  navy: cn(
    base,
    "bg-primary px-7 py-4 text-primary-foreground hover:-translate-y-1 hover:bg-navy-soft",
  ),
};

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Rótulo de seção com traço amarelo. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-display text-sm font-semibold tracking-wide",
        light ? "text-accent" : "text-navy-soft",
      )}
    >
      <span className="h-0.5 w-10 bg-accent" aria-hidden />
      {children}
    </p>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" className="size-11 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" className="fill-navy-mid" />
        <g fill="none" className="stroke-accent" strokeWidth="5" strokeLinecap="round">
          <circle cx="32" cy="32" r="19" />
          <path d="M14 30h36M32 38v13" />
        </g>
        <circle cx="32" cy="33" r="6" className="fill-accent" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.62rem] font-semibold tracking-[0.34em] opacity-80">
          AUTO ESCOLA
        </span>
        <span className="mt-1 font-display text-xl font-extrabold tracking-[0.06em]">
          CAPACITAR
        </span>
      </span>
    </span>
  );
}
