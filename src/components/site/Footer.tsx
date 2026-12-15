import { MessageCircle } from "lucide-react";
import { company, messages, navLinks, whatsappLink } from "@/content/site";
import { Logo, external } from "./ui";

export function Footer() {
  return (
    <footer className="relative bg-[var(--navy-deep)] text-primary-foreground">
      <div className="road-dash absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed text-primary-foreground/65">
            Formação de condutores responsáveis, preparados e conscientes.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <p className="font-display text-sm font-semibold text-accent">Navegação</p>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-primary-foreground/75 transition hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-sm font-semibold text-accent">Contato</p>
          <a
            href={whatsappLink(messages.contato)}
            {...external}
            className="mt-5 inline-flex items-center gap-3 font-display text-lg font-bold transition hover:text-accent"
          >
            <MessageCircle className="size-5 text-accent" aria-hidden />
            {company.whatsappDisplay}
          </a>
          <p className="mt-2 text-sm text-primary-foreground/60">Atendimento pelo WhatsApp</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-primary-foreground/50 sm:px-8">
          © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(messages.contato)}
      {...external}
      aria-label="Abrir conversa no WhatsApp"
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
