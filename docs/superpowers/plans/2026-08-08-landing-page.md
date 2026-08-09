# Arclab Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the default `create-next-app` starter page with a single-page, sales-oriented, animated dark-theme landing page for "Arclab", a studio selling app development, web development, and AI automation.

**Architecture:** A server-rendered `app/page.tsx` composes nine section components from `app/_components/` (private, non-routed folder), all copy sourced from a single typed data file `app/_lib/content.ts`. Only the nav and FAQ (interactive state) and the scroll-reveal wrapper (browser API) are client components; everything else stays server-rendered. All animation is native CSS (`@keyframes`, `grid-template-rows` transitions) plus one small `IntersectionObserver` wrapper — no new npm dependencies.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. No additional dependencies.

## Global Constraints

- No new npm dependencies (no animation libraries, no icon packages — inline SVG only). Source: spec "Non-goals".
- No new routes — everything lives on `/`. Source: spec "Non-goals".
- No real backend/contact form — CTA links to placeholder `https://cal.com/arclab/intro`. Source: spec "Non-goals" / "Brand placeholder".
- Content is Spanish-only, hardcoded in `app/_lib/content.ts`. Source: spec "Non-goals".
- Brand placeholder name is exactly `Arclab`, written so a find/replace of that string is sufficient to rebrand. Source: spec "Brand placeholder".
- Private folders `app/_components/` and `app/_lib/` per Next's underscore convention (opt out of routing). Source: spec "Architecture".
- Only `nav.tsx`, `reveal.tsx`, and `faq.tsx` are client components (`"use client"`); all other components stay server components. Source: spec "Architecture".
- All animations must respect `prefers-reduced-motion: reduce` (animation disabled/instant, not just slowed). Source: spec "Animation approach".
- Dark theme: background `zinc-950`/near-black, primary accent indigo/violet (~`#6d5efc`), secondary accent lime/emerald (~`#a3ff5e`) used sparingly. Source: spec "Visual design".
- No automated tests are added; verification is `npm run lint`, `npm run build`, and a manual dev-server check. Source: spec "Testing / verification".

---

### Task 1: Content data file

**Files:**
- Create: `app/_lib/content.ts`

**Interfaces:**
- Consumes: nothing (pure data).
- Produces (all imported later as `import { ... } from "@/app/_lib/content"`):
  - `BRAND: { name: string; tagline: string }`
  - `CAL_URL: string`
  - `NAV_LINKS: readonly { label: string; href: string }[]`
  - `HERO: { eyebrow: string; headline: string; subheadline: string; primaryCta: string; secondaryCta: string }`
  - `CLIENT_LOGOS: readonly string[]`
  - `type Service = { title: string; description: string; bullets: readonly string[]; icon: "apps" | "web" | "automation" }`
  - `SERVICES: readonly Service[]`
  - `type ProcessStep = { number: string; title: string; description: string }`
  - `PROCESS_STEPS: readonly ProcessStep[]`
  - `type Testimonial = { quote: string; name: string; role: string }`
  - `TESTIMONIALS: readonly Testimonial[]`
  - `type FaqItem = { question: string; answer: string }`
  - `FAQ_ITEMS: readonly FaqItem[]`
  - `FINAL_CTA: { heading: string; subheading: string; cta: string }`
  - `FOOTER_SOCIAL_LINKS: readonly { label: string; href: string }[]`

- [ ] **Step 1: Create the data file**

```ts
// app/_lib/content.ts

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
```

- [ ] **Step 2: Type-check the file**

Run: `npx tsc --noEmit`
Expected: no errors referencing `app/_lib/content.ts`.

- [ ] **Step 3: Commit**

```bash
git add app/_lib/content.ts
git commit -m "feat: add landing page content data"
```

---

### Task 2: Theme tokens and animation CSS

**Files:**
- Modify: `app/globals.css` (full replacement)

**Interfaces:**
- Consumes: nothing.
- Produces (CSS classes/vars later tasks rely on):
  - CSS vars `--color-accent`, `--color-accent-2` (usable as `var(--color-accent)` / `var(--color-accent-2)` in Tailwind arbitrary-value classes, e.g. `bg-[var(--color-accent)]`).
  - `.reveal` / `.reveal.is-visible` — used by `reveal.tsx` (Task 3).
  - `.hero-blob` / `.hero-blob-delay` — used by `hero.tsx` (Task 5).
  - `.marquee-track` — used by `logo-marquee.tsx` (Task 6).
  - `.faq-panel` / `.faq-panel.is-open` — used by `faq.tsx` (Task 10).

- [ ] **Step 1: Replace `app/globals.css`**

```css
@import "tailwindcss";

:root {
  --background: #09090b;
  --foreground: #fafafa;
  --color-accent: #6d5efc;
  --color-accent-2: #a3ff5e;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-accent: var(--color-accent);
  --color-accent-2: var(--color-accent-2);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
}

/* Scroll reveal (used by app/_components/reveal.tsx) */
.reveal {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.6s ease,
      transform 0.6s ease;
  }

  .reveal.is-visible {
    opacity: 1;
    transform: none;
  }
}

/* Hero gradient blobs (used by app/_components/hero.tsx) */
.hero-blob {
  position: absolute;
  border-radius: 9999px;
  filter: blur(80px);
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .hero-blob {
    animation: blob-drift 22s ease-in-out infinite;
  }

  .hero-blob-delay {
    animation-duration: 28s;
    animation-delay: -6s;
  }
}

@keyframes blob-drift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -40px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 25px) scale(0.95);
  }
  100% {
    transform: translate(0, 0) scale(1);
  }
}

/* Logo marquee (used by app/_components/logo-marquee.tsx) */
.marquee-track {
  display: flex;
  width: max-content;
}

@media (prefers-reduced-motion: no-preference) {
  .marquee-track {
    animation: marquee 30s linear infinite;
  }
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* FAQ accordion (used by app/_components/faq.tsx) */
.faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.faq-panel.is-open {
  grid-template-rows: 1fr;
}

.faq-panel > div {
  overflow: hidden;
  min-height: 0;
}
```

- [ ] **Step 2: Verify dev server picks up the styles without errors**

Run: `npm run dev` (in background), then `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/`
Expected: `200`. Stop the dev server afterward.

- [ ] **Step 3: Commit**

```bash
git add app/globals.css
git commit -m "feat: add theme tokens and animation CSS for landing page"
```

---

### Task 3: Scroll-reveal wrapper component

**Files:**
- Create: `app/_components/reveal.tsx`

**Interfaces:**
- Consumes: `.reveal` / `.reveal.is-visible` CSS classes from `app/globals.css` (Task 2).
- Produces: `Reveal` component, `export function Reveal({ children, delay, className }: { children: ReactNode; delay?: number; className?: string }): JSX.Element`, imported later as `import { Reveal } from "@/app/_components/reveal"`.

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/reveal.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/reveal.tsx
git commit -m "feat: add scroll-reveal wrapper component"
```

---

### Task 4: Nav component

**Files:**
- Create: `app/_components/nav.tsx`

**Interfaces:**
- Consumes: `BRAND`, `CAL_URL`, `NAV_LINKS` from `app/_lib/content.ts` (Task 1).
- Produces: `Nav` component, `export function Nav(): JSX.Element`, imported later as `import { Nav } from "@/app/_components/nav"`.

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useState } from "react";
import { BRAND, CAL_URL, NAV_LINKS } from "@/app/_lib/content";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-lg font-semibold tracking-tight text-white">
          {BRAND.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-[var(--color-accent)] px-5 py-2 text-sm font-medium text-white transition-transform hover:scale-105 md:inline-block"
        >
          Agendar llamada
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="text-zinc-200 md:hidden"
          aria-label="Abrir menú"
          aria-expanded={isOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/5 bg-zinc-950/95 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-zinc-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[var(--color-accent)] px-5 py-2 text-center text-sm font-medium text-white"
            >
              Agendar llamada
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/nav.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/nav.tsx
git commit -m "feat: add landing page nav with mobile menu"
```

---

### Task 5: Hero component

**Files:**
- Create: `app/_components/hero.tsx`

**Interfaces:**
- Consumes: `CAL_URL`, `HERO` from `app/_lib/content.ts` (Task 1); `.hero-blob` / `.hero-blob-delay` CSS from `app/globals.css` (Task 2).
- Produces: `Hero` component, `export function Hero(): JSX.Element`, imported later as `import { Hero } from "@/app/_components/hero"`.

- [ ] **Step 1: Create the component**

```tsx
import { CAL_URL, HERO } from "@/app/_lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-40">
      <div
        className="hero-blob left-[-10%] top-[-10%] h-[420px] w-[420px] bg-[var(--color-accent)]/40"
        aria-hidden
      />
      <div
        className="hero-blob hero-blob-delay right-[-10%] top-[10%] h-[380px] w-[380px] bg-[var(--color-accent-2)]/30"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent-2)]">
          {HERO.eyebrow}
        </p>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          {HERO.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          {HERO.subheadline}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--color-accent)] px-7 py-3 text-base font-medium text-white transition-transform hover:scale-105"
          >
            {HERO.primaryCta}
          </a>
          <a
            href="#servicios"
            className="rounded-full border border-white/15 px-7 py-3 text-base font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
          >
            {HERO.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/hero.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/hero.tsx
git commit -m "feat: add landing page hero section"
```

---

### Task 6: Logo marquee component

**Files:**
- Create: `app/_components/logo-marquee.tsx`

**Interfaces:**
- Consumes: `CLIENT_LOGOS` from `app/_lib/content.ts` (Task 1); `.marquee-track` CSS from `app/globals.css` (Task 2).
- Produces: `LogoMarquee` component, `export function LogoMarquee(): JSX.Element`, imported later as `import { LogoMarquee } from "@/app/_components/logo-marquee"`.

- [ ] **Step 1: Create the component**

```tsx
import { CLIENT_LOGOS } from "@/app/_lib/content";

export function LogoMarquee() {
  const logos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="border-y border-white/5 py-10">
      <p className="text-center text-xs font-medium uppercase tracking-widest text-zinc-500">
        Empresas que ya confían en nosotros
      </p>
      <div className="mt-6 overflow-hidden">
        <div className="marquee-track gap-16">
          {logos.map((logo, index) => (
            <span
              key={`${logo}-${index}`}
              className="shrink-0 text-xl font-semibold tracking-tight text-zinc-600"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/logo-marquee.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/logo-marquee.tsx
git commit -m "feat: add landing page logo marquee"
```

---

### Task 7: Services component

**Files:**
- Create: `app/_components/services.tsx`

**Interfaces:**
- Consumes: `Reveal` from `app/_components/reveal.tsx` (Task 3); `SERVICES`, `type Service` from `app/_lib/content.ts` (Task 1).
- Produces: `Services` component, `export function Services(): JSX.Element`, imported later as `import { Services } from "@/app/_components/services"`.

- [ ] **Step 1: Create the component**

```tsx
import type { ReactNode } from "react";
import { Reveal } from "@/app/_components/reveal";
import { SERVICES, type Service } from "@/app/_lib/content";

const ICONS: Record<Service["icon"], ReactNode> = {
  apps: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <line x1="11" y1="18" x2="13" y2="18" strokeLinecap="round" />
    </svg>
  ),
  web: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9z" />
    </svg>
  ),
  automation: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6L12 2z" />
      <path d="M19 15l0.8 2.4L22 18l-2.2 0.6L19 21l-0.8-2.4L16 18l2.2-0.6L19 15z" />
    </svg>
  ),
};

export function Services() {
  return (
    <section id="servicios" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Todo lo que necesitas para lanzar y escalar
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Tres disciplinas, un solo equipo: de la idea al producto en producción.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:bg-white/[0.06]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent-2)]">
                  {ICONS[service.icon]}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-zinc-300">
                      <span className="mt-1 text-[var(--color-accent-2)]">✓</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/services.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/services.tsx
git commit -m "feat: add landing page services section"
```

---

### Task 8: Process component

**Files:**
- Create: `app/_components/process.tsx`

**Interfaces:**
- Consumes: `Reveal` from `app/_components/reveal.tsx` (Task 3); `PROCESS_STEPS` from `app/_lib/content.ts` (Task 1).
- Produces: `Process` component, `export function Process(): JSX.Element`, imported later as `import { Process } from "@/app/_components/process"`.

- [ ] **Step 1: Create the component**

```tsx
import { Reveal } from "@/app/_components/reveal";
import { PROCESS_STEPS } from "@/app/_lib/content";

export function Process() {
  return (
    <section id="proceso" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Cómo trabajamos
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Un proceso simple, transparente y con entregas visibles desde la primera semana.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 100}>
              <div className="border-l-2 border-[var(--color-accent)]/40 pl-6">
                <span className="font-mono text-sm text-[var(--color-accent-2)]">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/process.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/process.tsx
git commit -m "feat: add landing page process section"
```

---

### Task 9: Testimonials component

**Files:**
- Create: `app/_components/testimonials.tsx`

**Interfaces:**
- Consumes: `Reveal` from `app/_components/reveal.tsx` (Task 3); `TESTIMONIALS` from `app/_lib/content.ts` (Task 1).
- Produces: `Testimonials` component, `export function Testimonials(): JSX.Element`, imported later as `import { Testimonials } from "@/app/_components/testimonials"`.

- [ ] **Step 1: Create the component**

```tsx
import { Reveal } from "@/app/_components/reveal";
import { TESTIMONIALS } from "@/app/_lib/content";

export function Testimonials() {
  return (
    <section id="testimonios" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 100}>
              <figure className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <blockquote className="text-base leading-7 text-zinc-200">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-zinc-500">{testimonial.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/testimonials.tsx`
Expected: no errors (note: curly quotes are HTML entities `&ldquo;`/`&rdquo;` to satisfy the `react/no-unescaped-entities` rule that ships with `eslint-config-next`).

- [ ] **Step 3: Commit**

```bash
git add app/_components/testimonials.tsx
git commit -m "feat: add landing page testimonials section"
```

---

### Task 10: FAQ component

**Files:**
- Create: `app/_components/faq.tsx`

**Interfaces:**
- Consumes: `Reveal` from `app/_components/reveal.tsx` (Task 3); `FAQ_ITEMS` from `app/_lib/content.ts` (Task 1); `.faq-panel` / `.faq-panel.is-open` CSS from `app/globals.css` (Task 2).
- Produces: `Faq` component, `export function Faq(): JSX.Element`, imported later as `import { Faq } from "@/app/_components/faq"`.

- [ ] **Step 1: Create the component**

```tsx
"use client";

import { useState } from "react";
import { Reveal } from "@/app/_components/reveal";
import { FAQ_ITEMS } from "@/app/_lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Preguntas frecuentes
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-white">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 text-xl text-[var(--color-accent-2)] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className={`faq-panel ${isOpen ? "is-open" : ""}`}>
                  <div>
                    <p className="pb-5 text-sm leading-6 text-zinc-400">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/faq.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/faq.tsx
git commit -m "feat: add landing page FAQ accordion"
```

---

### Task 11: Final CTA band component

**Files:**
- Create: `app/_components/cta.tsx`

**Interfaces:**
- Consumes: `Reveal` from `app/_components/reveal.tsx` (Task 3); `CAL_URL`, `FINAL_CTA` from `app/_lib/content.ts` (Task 1).
- Produces: `Cta` component, `export function Cta(): JSX.Element`, imported later as `import { Cta } from "@/app/_components/cta"`.

- [ ] **Step 1: Create the component**

```tsx
import { CAL_URL, FINAL_CTA } from "@/app/_lib/content";
import { Reveal } from "@/app/_components/reveal";

export function Cta() {
  return (
    <section className="px-6 py-24">
      <Reveal className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-[var(--color-accent)]/20 via-transparent to-[var(--color-accent-2)]/10 px-8 py-16 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {FINAL_CTA.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
          {FINAL_CTA.subheading}
        </p>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-[var(--color-accent)] px-7 py-3 text-base font-medium text-white transition-transform hover:scale-105"
        >
          {FINAL_CTA.cta}
        </a>
      </Reveal>
    </section>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/cta.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/cta.tsx
git commit -m "feat: add landing page final CTA band"
```

---

### Task 12: Footer component

**Files:**
- Create: `app/_components/footer.tsx`

**Interfaces:**
- Consumes: `BRAND`, `FOOTER_SOCIAL_LINKS`, `NAV_LINKS` from `app/_lib/content.ts` (Task 1).
- Produces: `Footer` component, `export function Footer(): JSX.Element`, imported later as `import { Footer } from "@/app/_components/footer"`.

- [ ] **Step 1: Create the component**

```tsx
import { BRAND, FOOTER_SOCIAL_LINKS, NAV_LINKS } from "@/app/_lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-lg font-semibold text-white">{BRAND.name}</p>
          <p className="mt-1 text-sm text-zinc-500">{BRAND.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {FOOTER_SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="text-sm text-zinc-400 hover:text-white"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
```

- [ ] **Step 2: Type-check and lint**

Run: `npx tsc --noEmit && npx eslint app/_components/footer.tsx`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add app/_components/footer.tsx
git commit -m "feat: add landing page footer"
```

---

### Task 13: Compose the page and update metadata

**Files:**
- Modify: `app/page.tsx` (full replacement)
- Modify: `app/layout.tsx:15-18` (metadata object only)

**Interfaces:**
- Consumes: `Nav` (Task 4), `Hero` (Task 5), `LogoMarquee` (Task 6), `Services` (Task 7), `Process` (Task 8), `Testimonials` (Task 9), `Faq` (Task 10), `Cta` (Task 11), `Footer` (Task 12) — all as named exports from their respective `app/_components/*.tsx` files.
- Produces: the default-exported `Home` page component Next.js renders at `/`.

- [ ] **Step 1: Replace `app/page.tsx`**

```tsx
import { Nav } from "@/app/_components/nav";
import { Hero } from "@/app/_components/hero";
import { LogoMarquee } from "@/app/_components/logo-marquee";
import { Services } from "@/app/_components/services";
import { Process } from "@/app/_components/process";
import { Testimonials } from "@/app/_components/testimonials";
import { Faq } from "@/app/_components/faq";
import { Cta } from "@/app/_components/cta";
import { Footer } from "@/app/_components/footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-950">
      <Nav />
      <main className="flex-1">
        <Hero />
        <LogoMarquee />
        <Services />
        <Process />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
```

- [ ] **Step 2: Update metadata in `app/layout.tsx`**

Replace the existing `metadata` object (currently `title: "Create Next App"`, `description: "Generated by create next app"`) with:

```tsx
export const metadata: Metadata = {
  title: "Arclab — Apps, web y automatización con IA",
  description:
    "Diseñamos, desarrollamos y automatizamos con IA para que tu negocio lance más rápido y opere mejor.",
};
```

Leave the rest of `app/layout.tsx` (font setup, `RootLayout` function, `<html>`/`<body>` structure) unchanged.

- [ ] **Step 3: Type-check and lint the whole project**

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx app/layout.tsx
git commit -m "feat: compose landing page sections and update site metadata"
```

---

### Task 14: Full build and manual verification

**Files:** none (verification only).

**Interfaces:** none.

- [ ] **Step 1: Production build**

Run: `npm run build`
Expected: build succeeds with no type or lint errors, `/` listed as a static/prerendered route in the output.

- [ ] **Step 2: Start the dev server and smoke-test the page**

Run in background: `npm run dev`
Then: `curl -s http://localhost:3000/ | grep -o "Convertimos ideas en producto digital"`
Expected: the headline string is found in the HTML response (confirms SSR of hero content).

- [ ] **Step 3: Confirm section anchors are present**

Run: `curl -s http://localhost:3000/ | grep -oE 'id="(servicios|proceso|testimonios|faq)"'`
Expected: all four `id="..."` occurrences are found (confirms every section rendered).

- [ ] **Step 4: Stop the dev server**

Stop the background `npm run dev` process started in Step 2.

- [ ] **Step 5: Manual visual check (human-in-the-loop)**

Open `http://localhost:3000/` in a browser (or use the `run` skill / `claude-in-chrome` to screenshot it):
- Confirm the hero's gradient blobs are animating.
- Scroll down and confirm each section fades in as it enters the viewport.
- Click a FAQ question and confirm the accordion opens/closes smoothly.
- Resize to a mobile width and confirm the nav hamburger menu opens/closes.
- Toggle "reduce motion" in OS/DevTools and confirm animations stop but content stays visible.

- [ ] **Step 6: Commit any fixes found during manual check**

If manual check step 5 surfaces issues, fix them in the relevant component file(s) and commit:

```bash
git add -A
git commit -m "fix: address issues found in manual landing page review"
```

(Skip this step if no issues were found.)

---

## Self-Review Notes

- **Spec coverage:** Nav (Task 4), Hero (Task 5), Logo marquee (Task 6), Services (Task 7), Process (Task 8), Testimonials (Task 9), FAQ (Task 10), CTA final (Task 11), Footer (Task 12) all map 1:1 to the spec's "Sections" list. Animation techniques (scroll reveal, hero blobs, marquee, FAQ height transition, reduced-motion) are all implemented in Tasks 2–3 and consumed throughout. Metadata update is Task 13. Verification steps match the spec's "Testing / verification" section exactly (lint, build, manual check) — Task 14.
- **Placeholder scan:** No TBD/TODO markers; every step has literal, complete code and copy.
- **Type consistency:** `Service["icon"]` union (`"apps" | "web" | "automation"`) defined in Task 1 matches the `ICONS` record keys in Task 7. `Reveal`'s prop shape (`children`, `delay?`, `className?`) defined in Task 3 matches every call site in Tasks 7–11. All content field names (`HERO.primaryCta`, `FINAL_CTA.cta`, etc.) are used consistently between Task 1's definitions and the components that consume them.
