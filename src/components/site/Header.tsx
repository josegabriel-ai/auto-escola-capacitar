import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { messages, navLinks, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo, btn, external } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        max > 0 ? String(window.scrollY / max) : "0",
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca no menu a seção que está na tela.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 text-primary-foreground sm:px-5 sm:pt-4">
      <div
        className={cn(
          "relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border transition-all duration-500",
          scrolled || open
            ? "border-primary-foreground/10 bg-navy-deep/80 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.7)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="flex items-center justify-between gap-6 px-4 py-3 sm:px-6">
          <a
            href="#inicio"
            aria-label="AUTO ESCOLA CAPACITAR — início"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 font-display text-sm font-medium transition hover:text-accent",
                  active === link.href ? "text-accent" : "text-primary-foreground/80",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-500",
                    active === link.href ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappLink(messages.contato)}
              {...external}
              className={cn(btn.highlight, "hidden px-6 py-3 sm:inline-flex")}
            >
              <MessageCircle className="size-4" aria-hidden />
              Fale conosco
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-movel"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="grid size-11 place-items-center rounded-full border border-primary-foreground/25 transition hover:border-accent hover:text-accent lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div id="menu-movel" className="menu-panel lg:hidden" data-open={open}>
          <nav className="overflow-hidden" aria-label="Menu" inert={!open}>
            <div className="flex flex-col px-5 pb-5">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${i * 55 + 120}ms` : "0ms" }}
                  className={cn(
                    "border-t border-primary-foreground/10 py-4 font-display text-lg font-semibold transition duration-500",
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  )}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappLink(messages.contato)}
                {...external}
                className={cn(btn.highlight, "mt-3")}
              >
                <MessageCircle className="size-4" aria-hidden />
                Fale conosco
              </a>
            </div>
          </nav>
        </div>

        {/* Progresso de rolagem */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
          style={{ transform: "scaleX(var(--progress, 0))" }}
        />
      </div>
    </header>
  );
}
