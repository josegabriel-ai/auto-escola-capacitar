import {
  ArrowLeftRight,
  ArrowUpRight,
  CarFront,
  CirclePlus,
  LayoutGrid,
  Motorbike,
  RefreshCw,
  Route,
  type LucideIcon,
} from "lucide-react";
import { services, whatsappLink, type Service, type ServiceIcon } from "@/content/site";
import { Tilt } from "./Tilt";
import { Eyebrow, external } from "./ui";

const icons: Record<ServiceIcon, LucideIcon> = {
  moto: Motorbike,
  carro: CarFront,
  ambos: Route,
  adicao: CirclePlus,
  mudanca: ArrowLeftRight,
  renovacao: RefreshCw,
  outros: LayoutGrid,
};

const ask = (s: Service) => whatsappLink(`Olá! Gostaria de informações sobre: ${s.name}.`);

/** Categorias A, B e AB: cards escuros com letra gigante em profundidade. */
function CategoryCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <Tilt
      as="article"
      className="reveal group relative flex min-h-[22rem] flex-col overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,var(--navy-mid),var(--navy-deep))] p-8 text-primary-foreground shadow-card"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -bottom-10 font-display text-[11rem] leading-none font-extrabold tracking-tighter text-primary-foreground/[0.06] transition duration-700 [transform:translateZ(0)] group-hover:-translate-y-2 group-hover:text-accent/20"
      >
        {service.category}
      </span>
      <div className="flex items-start justify-between [transform:translateZ(40px)]">
        <span className="grid size-16 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-glow transition duration-500 group-hover:-rotate-6 group-hover:scale-105">
          <Icon className="size-8" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="font-display text-4xl font-extrabold text-accent">{service.category}</span>
      </div>
      <h3 className="mt-auto pt-10 font-display text-2xl leading-snug font-bold [transform:translateZ(30px)]">
        {service.name}
      </h3>
      <p className="mt-3 max-w-xs leading-relaxed text-primary-foreground/75 [transform:translateZ(20px)]">
        {service.description}
      </p>
      <a
        href={ask(service)}
        {...external}
        aria-label={`Consultar informações sobre ${service.name}`}
        className="relative z-20 mt-7 inline-flex items-center gap-2 self-start border-b-2 border-accent pb-1 font-display text-sm font-bold text-accent transition-[gap] duration-300 hover:gap-4"
      >
        Consultar informações
        <ArrowUpRight className="size-4" aria-hidden />
      </a>
    </Tilt>
  );
}

/** Demais serviços: lista horizontal, sem caixas repetidas. */
function ServiceRow({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <li className="reveal">
      <a
        href={ask(service)}
        {...external}
        aria-label={`Consultar informações sobre ${service.name}`}
        className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 px-4 py-6 transition duration-500 hover:bg-primary/[0.04] sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.3fr)_auto] sm:gap-x-8 sm:px-8"
      >
        <span
          className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent transition duration-500 group-hover:scale-y-100"
          aria-hidden
        />
        <span className="row-span-2 grid size-12 place-items-center rounded-xl bg-muted text-primary transition duration-300 group-hover:bg-accent group-hover:text-accent-foreground sm:row-span-1">
          <Icon className="size-6" strokeWidth={1.75} aria-hidden />
        </span>
        <h3 className="font-display text-lg font-bold sm:text-xl">{service.name}</h3>
        <p className="col-start-2 text-muted-foreground sm:col-start-auto">{service.description}</p>
        <span className="col-start-3 row-start-1 row-span-2 grid size-11 place-items-center rounded-full border border-border text-primary transition duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent sm:col-start-auto sm:row-span-1 sm:row-start-auto">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
      </a>
    </li>
  );
}

export function Services() {
  const featured = services.filter((s) => s.category);
  const others = services.filter((s) => !s.category);
  return (
    <section id="servicos" className="relative scroll-mt-20 bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Serviços</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
              O caminho certo para cada etapa da sua habilitação.
            </h2>
          </div>
          <p className="max-w-sm text-lg text-muted-foreground">
            Escolha o serviço e fale direto com a nossa equipe pelo WhatsApp.
          </p>
        </div>

        {featured.length > 0 && (
          <div className="mt-14 grid gap-6 [perspective:1400px] md:grid-cols-3">
            {featured.map((s) => (
              <CategoryCard key={s.id} service={s} />
            ))}
          </div>
        )}
        {others.length > 0 && (
          <ul className="mt-10 divide-y divide-border overflow-hidden rounded-[2rem] border border-border bg-card">
            {others.map((s) => (
              <ServiceRow key={s.id} service={s} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
