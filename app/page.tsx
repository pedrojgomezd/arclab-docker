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
