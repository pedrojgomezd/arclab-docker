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
