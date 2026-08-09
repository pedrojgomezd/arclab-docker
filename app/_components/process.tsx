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
