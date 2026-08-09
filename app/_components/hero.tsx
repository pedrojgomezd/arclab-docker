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
