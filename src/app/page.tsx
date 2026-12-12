import { Demo, Examples, Faq, Footer, Header, Hero, HowItWorks, Modules, Stats, TypesStrip } from "@/components/landing/Sections";

export default function Home() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <TypesStrip />
        <Stats />
        <Modules />
        <HowItWorks />
        <Examples />
        <Demo />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
