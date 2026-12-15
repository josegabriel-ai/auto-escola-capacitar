import { useRef, type CSSProperties } from "react";
import { MessageCircle } from "lucide-react";
import { company, cta, messages, whatsappLink } from "@/content/site";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { cn } from "@/lib/utils";
import { btn, external } from "./ui";

export function CallToAction() {
  const ref = useRef<HTMLDivElement>(null);
  usePointerParallax(ref);

  return (
    <section id="contato" className="scroll-mt-20 bg-background px-4 py-24 sm:px-8 sm:py-32">
      <div
        ref={ref}
        style={{ "--px": 0, "--py": 0 } as CSSProperties}
        className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,var(--navy-deep),var(--navy-mid))] px-6 py-20 text-center text-primary-foreground shadow-card sm:px-16 sm:py-28"
      >
        {/* Anéis em camadas que se deslocam com o mouse, como volantes ao fundo */}
        <div
          className="absolute -top-28 -right-24 size-80 rounded-full border-[30px] border-accent/90"
          style={{ transform: "translate3d(calc(var(--px) * -22px), calc(var(--py) * -16px), 0)" }}
          aria-hidden
        />
        <div
          className="absolute -bottom-36 -left-24 size-96 rounded-full border-2 border-accent/30"
          style={{ transform: "translate3d(calc(var(--px) * 30px), calc(var(--py) * 20px), 0)" }}
          aria-hidden
        />
        <div
          className="absolute -bottom-24 -left-10 size-64 rounded-full border-2 border-accent/20"
          style={{ transform: "translate3d(calc(var(--px) * 16px), calc(var(--py) * 10px), 0)" }}
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 road-dash" aria-hidden />

        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-display text-4xl leading-[1.04] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl">
            {cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80 sm:text-xl">
            {cta.text}
          </p>
          <a
            href={whatsappLink(messages.comecar)}
            {...external}
            className={cn(btn.highlight, "mt-10 px-10 py-5 text-base")}
          >
            <MessageCircle className="size-5" aria-hidden />
            {cta.button}
          </a>
          <p className="mt-6 text-sm text-primary-foreground/60">
            WhatsApp {company.whatsappDisplay}
          </p>
        </div>
      </div>
    </section>
  );
}
