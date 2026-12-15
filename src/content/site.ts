// Conteúdo do site. Edite aqui textos, serviços, diferenciais, fotos e depoimentos.
import heroImg from "@/assets/hero.jpg";
import sobreImg from "@/assets/sobre.jpg";
import carroImg from "@/assets/galeria-carro.jpg";
import motoImg from "@/assets/galeria-moto.jpg";
import estruturaImg from "@/assets/galeria-estrutura.jpg";
import equipeImg from "@/assets/galeria-equipe.jpg";
import alunosImg from "@/assets/galeria-alunos.jpg";

export const company = {
  name: "AUTO ESCOLA CAPACITAR",
  shortName: "Capacitar",
  whatsappNumber: "556630226170",
  whatsappDisplay: "(66) 3022-6170",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  contato: "Olá! Vim pelo site da AUTO ESCOLA CAPACITAR e gostaria de mais informações.",
  matricula: "Olá! Vim pelo site e quero me matricular na AUTO ESCOLA CAPACITAR.",
  comecar: "Olá! Quero conquistar minha habilitação. Como faço para começar na Capacitar?",
} as const;

export const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Galeria", href: "#galeria" },
  { label: "Depoimentos", href: "#depoimentos" },
] as const;

export const hero = {
  image: heroImg,
  title: "Seu futuro começa com a",
  titleHighlight: "liberdade de dirigir.",
  subtitle:
    "Prepare-se para conquistar sua habilitação com quem entende de formação, segurança e direção.",
  primaryCta: "Quero me matricular",
  secondaryCta: "Conheça nossos serviços",
};

export type ServiceIcon =
  "moto" | "carro" | "ambos" | "adicao" | "mudanca" | "renovacao" | "outros";

export type Service = {
  id: string;
  icon: ServiceIcon;
  /** Letra da categoria mostrada em destaque (apenas primeira habilitação). */
  category?: string;
  name: string;
  description: string;
};

// Para remover um serviço, apague o bloco dele. Para editar, altere nome e descrição.
export const services: Service[] = [
  {
    id: "categoria-a",
    icon: "moto",
    category: "A",
    name: "Primeira habilitação — Categoria A",
    description: "Para quem quer pilotar motocicletas com preparo, segurança e confiança.",
  },
  {
    id: "categoria-b",
    icon: "carro",
    category: "B",
    name: "Primeira habilitação — Categoria B",
    description: "Para quem quer dirigir automóveis com tranquilidade e responsabilidade.",
  },
  {
    id: "categoria-ab",
    icon: "ambos",
    category: "AB",
    name: "Primeira habilitação — Categoria AB",
    description: "Carro e moto em uma única formação, para quem quer liberdade completa.",
  },
  {
    id: "adicao",
    icon: "adicao",
    name: "Adição de categoria",
    description: "Já é habilitado? Inclua uma nova categoria na sua CNH.",
  },
  {
    id: "mudanca",
    icon: "mudanca",
    name: "Mudança de categoria",
    description: "Avance para outra categoria de habilitação com a orientação da nossa equipe.",
  },
  {
    id: "renovacao",
    icon: "renovacao",
    name: "Renovação de CNH",
    description: "Conte com a nossa orientação para manter sua habilitação em dia.",
  },
  {
    id: "outros",
    icon: "outros",
    name: "Outros serviços",
    description:
      "Precisa de algo diferente? Consulte nossa equipe sobre os demais serviços disponíveis.",
  },
];

export const about = {
  image: sobreImg,
  eyebrow: "Sobre a Capacitar",
  title: "Muito mais que uma autoescola.",
  titleHighlight: "Uma preparação para a vida.",
  paragraphs: [
    "A AUTO ESCOLA CAPACITAR é comprometida com a formação de condutores responsáveis, preparados e conscientes.",
    "Aqui, aprender a dirigir vai além de conquistar um documento: é desenvolver atenção, respeito e segurança para cada trajeto, todos os dias.",
  ],
  pillars: ["Responsáveis", "Preparados", "Conscientes"],
};

export type DifferentialIcon = "ensino" | "atendimento" | "seguranca" | "preparacao";

export const differentials: { icon: DifferentialIcon; title: string; description: string }[] = [
  {
    icon: "ensino",
    title: "Ensino com responsabilidade",
    description: "Cada etapa da formação é conduzida com seriedade e atenção ao seu aprendizado.",
  },
  {
    icon: "atendimento",
    title: "Atendimento humanizado",
    description: "Você é ouvido, orientado e acompanhado do primeiro contato até a habilitação.",
  },
  {
    icon: "seguranca",
    title: "Compromisso com a segurança",
    description: "Formamos condutores que valorizam a própria vida e a de quem está ao redor.",
  },
  {
    icon: "preparacao",
    title: "Preparação para novos condutores",
    description: "Orientação para quem está começando ganhar confiança ao volante e no guidão.",
  },
];

// Imagens ilustrativas: troque o arquivo em src/assets (mesmo nome) pelas fotos reais.
export const gallery = [
  {
    id: "carro",
    image: carroImg,
    label: "Veículos das aulas",
    alt: "Carro branco usado em aulas de direção",
    span: "lg:col-span-2 lg:row-span-2 col-span-2",
  },
  {
    id: "moto",
    image: motoImg,
    label: "Motocicletas",
    alt: "Motocicleta em pista de treino com cones",
    span: "lg:row-span-2",
  },
  {
    id: "alunos",
    image: alunosImg,
    label: "Momentos dos alunos",
    alt: "Aluno sorrindo dentro do carro segurando a chave",
    span: "lg:row-span-2",
  },
  {
    id: "estrutura",
    image: estruturaImg,
    label: "Estrutura",
    alt: "Sala de aula da autoescola",
    span: "lg:col-span-2",
  },
  {
    id: "equipe",
    image: equipeImg,
    label: "Equipe",
    alt: "Instrutores da autoescola em frente a um carro",
    span: "lg:col-span-2 col-span-2",
  },
] as const;

// Depoimentos demonstrativos. Substitua pelos reais quando a empresa enviar.
export const testimonials = [
  {
    name: "Nome do aluno",
    detail: "Categoria B",
    text: "Este é um texto de exemplo. Aqui vai aparecer o depoimento real de um aluno contando como foi sua experiência na Capacitar.",
  },
  {
    name: "Nome da aluna",
    detail: "Categoria AB",
    text: "Espaço reservado para uma avaliação verdadeira. O conteúdo será substituído assim que a autoescola enviar os depoimentos.",
  },
  {
    name: "Nome do aluno",
    detail: "Categoria A",
    text: "Exemplo de depoimento. Em breve, a opinião de quem conquistou a habilitação com a Capacitar estará aqui.",
  },
];

export const cta = {
  title: "Está pronto para conquistar sua habilitação?",
  text: "Dê o primeiro passo para sua independência. Entre em contato com nossa equipe e descubra como começar.",
  button: "Falar com a Capacitar",
};

// Categorias mostradas no hero (mesmas informações dos serviços A, B e AB).
export const heroCategories = [
  { letter: "A", label: "Moto" },
  { letter: "B", label: "Carro" },
  { letter: "AB", label: "Carro e moto" },
] as const;
