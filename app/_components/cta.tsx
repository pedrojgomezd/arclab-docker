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
