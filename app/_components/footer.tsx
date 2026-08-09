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
