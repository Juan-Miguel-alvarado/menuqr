import { Demo, Examples, Faq, Features, Footer, Header, Hero, HowItWorks, TypesBand } from "@/components/landing/Sections";

export default function Home() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <TypesBand />
        <HowItWorks />
        <Examples />
        <Features />
        <Demo />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
