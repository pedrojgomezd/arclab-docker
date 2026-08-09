export const BRAND = {
  name: "Arclab",
  tagline: "Apps, web y automatización con IA.",
} as const;

export const CAL_URL = "https://cal.com/arclab/intro";

export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "FAQ", href: "#faq" },
] as const;

export const HERO = {
  eyebrow: "Apps · Web · Automatización con IA",
  headline: "Convertimos ideas en producto digital",
  subheadline:
    "Diseñamos, desarrollamos y automatizamos con IA para que tu negocio lance más rápido y opere mejor. De la idea al producto en producción.",
  primaryCta: "Agendar una llamada",
  secondaryCta: "Ver servicios",
} as const;

export const CLIENT_LOGOS = [
  "NORTE",
  "Vaultly",
  "Kernal",
  "Bloomo",
  "Ridge & Co",
  "Fintra",
  "Loopward",
  "Suma Labs",
] as const;

export type Service = {
  title: string;
  description: string;
  bullets: readonly string[];
  icon: "apps" | "web" | "automation";
};

export const SERVICES: readonly Service[] = [
  {
    icon: "apps",
    title: "Apps móviles",
    description:
      "Aplicaciones iOS y Android nativas o multiplataforma, rápidas y listas para escalar.",
    bullets: [
      "React Native / Expo",
      "Publicación en App Store y Google Play",
      "Integración con tus sistemas actuales",
    ],
  },
  {
    icon: "web",
    title: "Desarrollo web",
    description:
      "Sitios y plataformas web rápidas, accesibles y optimizadas para convertir.",
    bullets: [
      "Next.js y stack moderno",
      "SEO técnico y performance",
      "Paneles y dashboards a medida",
    ],
  },
  {
    icon: "automation",
    title: "Automatización con IA",
    description:
      "Flujos y agentes que eliminan trabajo manual y aceleran tus operaciones.",
    bullets: [
      "Agentes e integraciones con IA",
      "Automatización de procesos internos",
      "Chatbots y asistentes a medida",
    ],
  },
] as const;

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Descubrimiento",
    description:
      "Entendemos tu negocio, objetivos y usuarios para definir el alcance correcto.",
  },
  {
    number: "02",
    title: "Diseño",
    description:
      "Prototipamos la experiencia y validamos contigo antes de escribir una línea de código.",
  },
  {
    number: "03",
    title: "Desarrollo",
    description:
      "Construimos en sprints cortos, con entregas visibles cada semana.",
  },
  {
    number: "04",
    title: "Lanzamiento y soporte",
    description:
      "Publicamos, medimos y seguimos optimizando junto a tu equipo.",
  },
] as const;

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "Arclab entendió el problema desde la primera llamada. En seis semanas teníamos la app en producción.",
    name: "Marcela Ibáñez",
    role: "Head of Product, Bloomo",
  },
  {
    quote:
      "La automatización que construyeron nos quitó horas de trabajo manual cada semana.",
    name: "Diego Salazar",
    role: "COO, Fintra",
  },
  {
    quote:
      "Comunicación clara, entregas puntuales y un producto final que superó lo que pedimos.",
    name: "Andrea Torres",
    role: "Founder, Ridge & Co",
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "¿Cuánto cuesta un proyecto con Arclab?",
    answer:
      "Depende del alcance. Después de la llamada inicial te enviamos una propuesta con rango de inversión y tiempos claros, sin sorpresas.",
  },
  {
    question: "¿Cuánto tiempo toma desarrollar mi proyecto?",
    answer:
      "Un MVP suele tomar entre 4 y 8 semanas. Proyectos más grandes se dividen en fases con entregas cada 1-2 semanas.",
  },
  {
    question: "¿Con qué tecnologías trabajan?",
    answer:
      "Next.js, React Native/Expo, Node.js y las herramientas de IA más adecuadas para cada caso (OpenAI, Anthropic, y modelos open source cuando aplica).",
  },
  {
    question: "¿Dan soporte después del lanzamiento?",
    answer:
      "Sí. Todos los proyectos incluyen un período de soporte post-lanzamiento y planes de mantenimiento continuo opcionales.",
  },
  {
    question: "¿Cómo empezamos?",
    answer:
      "Agenda una llamada de 30 minutos. Ahí revisamos tu idea, resolvemos dudas y definimos los próximos pasos.",
  },
] as const;

export const FINAL_CTA = {
  heading: "¿Listo para construir tu próximo producto?",
  subheading:
    "Agenda una llamada de 30 minutos, sin costo, y te contamos cómo lo haríamos.",
  cta: "Agendar una llamada",
} as const;

export const FOOTER_SOCIAL_LINKS = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "GitHub", href: "#" },
] as const;
