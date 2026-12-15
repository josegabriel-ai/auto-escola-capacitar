import {
  BookOpenCheck,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { differentials, type DifferentialIcon } from "@/content/site";
import { Eyebrow } from "./ui";

const icons: Record<DifferentialIcon, LucideIcon> = {
  ensino: BookOpenCheck,
  atendimento: HeartHandshake,
  seguranca: ShieldCheck,
  preparacao: GraduationCap,
};

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative scroll-mt-20 overflow-hidden bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>Diferenciais</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
            O que guia cada aula na Capacitar.
          </h2>
        </div>

        {/* Uma estrada liga os quatro compromissos, sem caixas */}
        <ol className="relative mt-20 grid gap-14 lg:grid-cols-4 lg:gap-8">
          <span
            className="absolute top-8 left-8 hidden h-1 w-[calc(100%-4rem)] lg:block [background-image:repeating-linear-gradient(90deg,var(--accent)_0_26px,transparent_26px_48px)]"
            aria-hidden
          />
          <span
            className="absolute top-8 bottom-8 left-8 w-1 lg:hidden [background-image:repeating-linear-gradient(0deg,var(--accent)_0_26px,transparent_26px_48px)]"
            aria-hidden
          />
          {differentials.map((d) => {
            const Icon = icons[d.icon];
            return (
              <li key={d.title} className="reveal group relative pl-24 lg:pt-24 lg:pl-0">
                <span className="absolute top-0 left-0 grid size-16 place-items-center rounded-full bg-primary text-accent shadow-card ring-8 ring-background transition duration-500 [transform:translateZ(0)] group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="size-7" strokeWidth={1.6} aria-hidden />
                </span>
                <h3 className="font-display text-xl leading-snug font-bold">{d.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-muted-foreground">
                  {d.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
