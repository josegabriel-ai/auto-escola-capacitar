import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { about, messages, whatsappLink } from "@/content/site";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { Eyebrow, btn, external } from "./ui";

export function About() {
  const ref = useRef<HTMLElement>(null);
  usePointerParallax(ref);

  return (
    <section
      id="sobre"
      ref={ref}
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="relative scroll-mt-20 overflow-hidden bg-navy-deep py-24 text-primary-foreground sm:py-32"
    >
      <div className="absolute inset-x-0 top-0 road-dash" aria-hidden />
      {/* Marca d'água editorial */}
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-6 font-display text-[clamp(8rem,26vw,24rem)] leading-none font-extrabold tracking-[-0.04em] text-primary-foreground/[0.035] select-none"
      >
        Capacitar
      </p>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div className="reveal relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none">
          <div
            className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d]"
            style={{
              transform: "rotateY(calc(var(--px) * 5deg)) rotateX(calc(var(--py) * -3deg))",
            }}
          >
            <div
              className="absolute -top-6 -left-6 h-2/3 w-2/3 rounded-[2.25rem] bg-accent [transform:translateZ(-50px)]"
              aria-hidden
            />
            <div
              className="absolute -right-6 -bottom-6 h-1/2 w-1/2 rounded-[2.25rem] border border-accent/40 [transform:translateZ(-30px)]"
              aria-hidden
            />
            <img
              src={about.image}
              alt="Instrutor orientando uma aluna durante aula de direção"
              loading="lazy"
              width={1152}
              height={1440}
              className="relative aspect-[4/5] w-full rounded-[2.25rem] object-cover shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]"
            />
            <div className="absolute bottom-8 -left-3 rounded-2xl border border-primary-foreground/15 bg-navy-mid/80 px-6 py-5 shadow-card backdrop-blur-xl [transform:translateZ(60px)] sm:-left-8">
              <p className="font-display text-sm font-semibold text-accent">Formação</p>
              <p className="mt-1 font-display text-lg font-bold">Segurança e direção</p>
            </div>
          </div>
        </div>

        <div className="reveal">
          <Eyebrow light>{about.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
            {about.title} <span className="text-accent">{about.titleHighlight}</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-primary-foreground/75">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-9 flex flex-wrap gap-3">
            {about.pillars.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-2 font-display text-sm font-semibold backdrop-blur-sm"
              >
                <span className="grid size-5 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(messages.contato)}
            {...external}
            className={`${btn.highlight} mt-10`}
          >
            Converse com a nossa equipe
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </section>
  );
}
