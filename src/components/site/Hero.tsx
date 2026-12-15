import { useRef, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero, heroCategories, messages, whatsappLink } from "@/content/site";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { Tilt } from "./Tilt";
import { btn, external } from "./ui";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  usePointerParallax(ref);

  return (
    <section
      id="inicio"
      ref={ref}
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-deep text-primary-foreground"
    >
      {/* Plano 1: foto com perspectiva e parallax (camada mais ao fundo) */}
      <div className="intro-plane absolute inset-y-0 right-0 -z-30 w-full [perspective:1400px] lg:w-[82%]">
        <div
          className="size-full will-change-transform [transform-style:preserve-3d]"
          style={{
            transform:
              "translate3d(calc(var(--px) * -16px), calc(var(--py) * -9px), 0) rotateY(calc(var(--px) * -3.5deg)) rotateX(calc(var(--py) * 2.5deg)) scale(1.03)",
          }}
        >
          <img
            src={hero.image}
            alt="Automóvel e motocicleta em uma estrada ao anoitecer"
            fetchPriority="high"
            width={1792}
            height={1008}
            className="size-full object-cover object-[96%_center] [mask-image:linear-gradient(90deg,transparent_0%,#000_38%),linear-gradient(0deg,transparent_0%,#000_28%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
          />
        </div>
      </div>

      {/* Plano 2: luz e escurecimento para dar leitura ao texto */}
      <div
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_78%_52%,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_70%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy-deep)_88%,transparent)_0%,color-mix(in_oklab,var(--navy-deep)_80%,transparent)_52%,color-mix(in_oklab,var(--navy-deep)_25%,transparent)_80%,var(--navy-deep)_100%)] lg:bg-[linear-gradient(90deg,var(--navy-deep)_0%,color-mix(in_oklab,var(--navy-deep)_70%,transparent)_35%,transparent_70%)]"
        aria-hidden
      />

      {/* Plano 3: palavra gigante vazada que se desloca no sentido oposto ao mouse */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[6.5rem] -z-10 select-none sm:bottom-[3.2rem]"
        aria-hidden
        style={{ transform: "translate3d(calc(var(--px) * 26px), calc(var(--py) * 8px), 0)" }}
      >
        <p className="intro-word outline-text whitespace-nowrap text-center font-display text-[clamp(3.5rem,14vw,14rem)] leading-none font-extrabold tracking-[-0.02em] opacity-80">
          CAPACITAR
        </p>
      </div>

      {/* Conteúdo */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-36 pb-48 sm:px-8 lg:pb-64">
        <div
          className="max-w-3xl"
          style={{ transform: "translate3d(calc(var(--px) * 7px), calc(var(--py) * 4px), 0)" }}
        >
          <p
            style={d(0)}
            className="intro inline-flex items-center gap-3 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2 font-display text-xs font-semibold tracking-[0.22em] backdrop-blur-md"
          >
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            AUTO ESCOLA CAPACITAR
          </p>
          <h1
            style={d(1)}
            className="intro mt-7 font-display text-[2.7rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.7rem]"
          >
            {hero.title} <span className="text-accent">{hero.titleHighlight}</span>
          </h1>
          <p
            style={d(2)}
            className="intro mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80 sm:text-xl"
          >
            {hero.subtitle}
          </p>
          <div style={d(3)} className="intro mt-10 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappLink(messages.matricula)} {...external} className={btn.highlight}>
              {hero.primaryCta}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
            <a href="#servicos" className={btn.outlineLight}>
              {hero.secondaryCta}
              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-1"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </div>

      {/* Plano 4: barra de vidro flutuante com as categorias (mais perto da câmera) */}
      <div
        className="intro absolute right-5 bottom-[9.5rem] z-10 hidden lg:block xl:right-10"
        style={{
          ...d(5),
          transform: "translate3d(calc(var(--px) * 22px), calc(var(--py) * 14px), 0)",
        }}
      >
        <Tilt
          max={5}
          className="relative flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-navy-deep/60 p-2 pl-6 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl"
        >
          <p className="mr-2 font-display text-sm font-semibold text-primary-foreground/70">
            Primeira habilitação
          </p>
          {heroCategories.map((c) => (
            <a
              key={c.letter}
              href="#servicos"
              aria-label={`Categoria ${c.letter}: ${c.label}`}
              className="group flex items-center gap-2.5 rounded-full border border-primary-foreground/10 bg-primary-foreground/[0.05] py-1.5 pr-4 pl-1.5 transition duration-300 hover:border-accent/60 hover:bg-accent/10"
            >
              <span className="grid h-9 min-w-9 place-items-center rounded-full bg-accent px-2 font-display text-sm font-extrabold text-accent-foreground transition-transform duration-300 group-hover:-rotate-6">
                {c.letter}
              </span>
              <span className="font-display text-sm font-semibold">{c.label}</span>
            </a>
          ))}
        </Tilt>
      </div>

      {/* Categorias no celular/tablet: faixa compacta */}
      <div className="relative z-10 border-t border-primary-foreground/10 bg-navy-deep/70 backdrop-blur-md lg:hidden">
        <ul className="mx-auto flex max-w-7xl items-center gap-x-6 gap-y-3 overflow-x-auto px-5 py-4 sm:px-8">
          {heroCategories.map((c) => (
            <li key={c.letter} className="flex shrink-0 items-center gap-3">
              <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-accent px-2 font-display text-sm font-extrabold text-accent-foreground">
                {c.letter}
              </span>
              <span className="text-sm text-primary-foreground/85">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Faixa de estrada que fecha o hero e conduz para a próxima seção */}
      <div className="absolute inset-x-0 bottom-0 hidden lg:block" aria-hidden>
        <div className="road-dash opacity-90" />
      </div>
    </section>
  );
}
