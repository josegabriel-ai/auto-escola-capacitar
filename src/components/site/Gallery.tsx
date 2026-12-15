import { useState } from "react";
import { Expand } from "lucide-react";
import { gallery } from "@/content/site";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Eyebrow } from "./ui";

type Item = (typeof gallery)[number];

export function Gallery() {
  const [selected, setSelected] = useState<Item | null>(null);

  return (
    <section
      id="galeria"
      className="relative scroll-mt-20 bg-navy-deep py-24 text-primary-foreground sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow light>Galeria</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
              Conheça a Capacitar por dentro.
            </h2>
          </div>
          <p className="rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-2 text-sm text-primary-foreground/70">
            Imagens ilustrativas — em breve, fotos reais da autoescola.
          </p>
        </div>

        <ul className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] lg:grid-cols-4 lg:gap-5">
          {gallery.map((item) => (
            <li key={item.id} className={cn("reveal", item.span)}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Ampliar imagem: ${item.label}`}
                className="group relative size-full cursor-zoom-in overflow-hidden rounded-3xl bg-navy-mid text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="size-full object-cover transition duration-[900ms] ease-out group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-gallery-overlay transition-opacity duration-500 group-hover:opacity-80"
                  aria-hidden
                />
                <span
                  className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-primary-foreground/10 transition duration-500 group-hover:ring-accent/70"
                  aria-hidden
                />
                <p className="absolute bottom-5 left-5 flex items-center gap-3 font-display text-base font-bold">
                  <span
                    className="h-0.5 w-6 bg-accent transition-all duration-500 group-hover:w-12"
                    aria-hidden
                  />
                  {item.label}
                </p>
                <span
                  className="absolute top-4 right-4 grid size-10 translate-y-1 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  aria-hidden
                >
                  <Expand className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-5xl gap-0 overflow-hidden rounded-3xl border border-primary-foreground/15 bg-navy-deep p-0 text-primary-foreground [&>button]:top-4 [&>button]:right-4 [&>button]:grid [&>button]:size-10 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-navy-deep/80 [&>button]:text-primary-foreground [&>button]:opacity-100">
          {selected && (
            <>
              <img
                src={selected.image}
                alt={selected.alt}
                className="max-h-[75svh] w-full object-cover"
              />
              <div className="flex items-center gap-3 px-6 py-4">
                <span className="h-0.5 w-8 bg-accent" aria-hidden />
                <DialogTitle className="font-display text-lg font-bold">
                  {selected.label}
                </DialogTitle>
              </div>
              <DialogDescription className="sr-only">{selected.alt}</DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
