import { Quote } from "lucide-react";
import { testimonials } from "@/content/site";
import { Tilt } from "./Tilt";
import { Eyebrow } from "./ui";

export function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-20 bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>Depoimentos</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
            A palavra de quem aprende com a gente.
          </h2>
          <p className="mt-6 inline-block rounded-xl border border-dashed border-navy-soft/40 bg-card px-4 py-3 text-sm text-muted-foreground">
            <strong className="text-foreground">Conteúdo demonstrativo.</strong> Os textos abaixo
            são apenas exemplos e serão substituídos pelas avaliações reais dos alunos.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 [perspective:1400px] md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i} className="reveal">
              <Tilt
                max={4}
                className="relative flex h-full flex-col rounded-[2rem] border border-border bg-card p-8 shadow-card"
              >
                <span className="absolute top-6 right-6 rounded-full bg-accent px-3 py-1 font-display text-xs font-bold text-accent-foreground">
                  Exemplo
                </span>
                <Quote className="size-10 text-accent" strokeWidth={1.5} aria-hidden />
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-muted-foreground italic">
                  “{t.text}”
                </blockquote>
                <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  <span
                    className="grid size-12 place-items-center rounded-full bg-primary font-display font-bold text-accent"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.detail}</p>
                  </div>
                </div>
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
