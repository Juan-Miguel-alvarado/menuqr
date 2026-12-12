import Link from "next/link";
import Image from "next/image";
import { BellRing, CircleSlash, Image as ImageIcon, Plus, Printer, QrCode, Smartphone, Check } from "lucide-react";
import { Highlighter } from "@/components/ui/highlighter";
import { Marquee } from "@/components/ui/marquee";
import { WordRotate } from "@/components/ui/word-rotate";
import { Logo } from "@/components/brand/Logo";
import { FlowerBlob, Sparks, Starburst } from "@/components/brand/Shapes";
import { EXAMPLES, FAQS, FEATURES, PHOTOS, STEPS, TYPES } from "@/data/landing";
import { cn } from "@/lib/utils";
import { MenuPhone } from "./MenuPhone";
import { PausableMarquee } from "./PausableMarquee";
import { PillLink, Section, SectionTitle } from "./ui";

const NAV = [
  { href: "#como", label: "Cómo funciona" },
  { href: "#ejemplos", label: "Ejemplos" },
  { href: "#incluye", label: "Qué incluye" },
  { href: "#preguntas", label: "Preguntas" },
];

const DEMO = "/r/fogon-de-la-abuela?mesa=5";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-paper/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" aria-label="MenuQR, inicio" className="rounded-full">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-[17px] font-semibold lg:flex" aria-label="Principal">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative inline-flex min-h-12 items-center after:absolute after:bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-accent-deep after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <PillLink href="/entrar" variant="outline" size="md">
            Entrar
          </PillLink>
          <PillLink href="/registro" size="md" className="hidden px-5 whitespace-nowrap sm:inline-flex">
            Crear mi menú
          </PillLink>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  const featured = EXAMPLES[0];
  return (
    <section aria-labelledby="titulo" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-16 md:px-8 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <div className="relative z-10">
          <h1 id="titulo" className="reveal text-[2.9rem] leading-[0.98] font-extrabold tracking-[-0.035em] sm:text-7xl xl:text-[5.4rem]">
            El menú de tu
            <br />
            <span className="whitespace-nowrap">
              <Highlighter action="highlight" color="#f2d3bf" iterations={1} padding={6} animationDuration={900}>
                restaurante
              </Highlighter>
            </span>
            <br />
            en cada mesa.
          </h1>
          <p className="reveal mt-7 max-w-md text-xl text-ink/80" style={{ "--d": "0.15s" } as React.CSSProperties}>
            Tus clientes escanean un QR, ven los platos con foto y precio, y te mandan el pedido.{" "}
            <strong className="font-bold text-ink">Tú lo ves llegar al instante.</strong>
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-4" style={{ "--d": "0.25s" } as React.CSSProperties}>
            <PillLink href="/registro" arrow>
              Crear mi menú gratis
            </PillLink>
            <PillLink href={DEMO} variant="outline">
              Ver un menú de ejemplo
            </PillLink>
          </div>
          <p className="reveal mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-ink/80" style={{ "--d": "0.35s" } as React.CSSProperties}>
            <strong className="font-extrabold text-ink">Gratis</strong>
            <span aria-hidden="true" className="text-accent-deep">✦</span>
            <span>Listo en 10 minutos</span>
            <span aria-hidden="true" className="text-accent-deep">✦</span>
            <span>Sin instalar nada</span>
          </p>
        </div>

        {/* Collage */}
        <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[560px]" aria-hidden="true">
          <FlowerBlob className="absolute top-[6%] left-[14%] w-[62%] text-accent" />
          <div className="halftone absolute right-0 bottom-[6%] size-[46%] rounded-full opacity-70 [mask-image:radial-gradient(circle,black_35%,transparent_70%)]" />
          <div className="reveal absolute bottom-0 left-[4%] w-[52%]" style={{ "--d": "0.2s" } as React.CSSProperties}>
            <div className="-rotate-3 rounded-[28px] bg-surface p-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]">
              <Image
                src={PHOTOS.chef}
                alt=""
                width={450}
                height={562}
                priority
                className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_30%]"
              />
            </div>
          </div>
          <div className="reveal absolute top-[2%] right-[6%] w-[36%]" style={{ "--d": "0.35s" } as React.CSSProperties}>
            <div className="float [--r:6deg]">
              <MenuPhone ex={featured} fontSize={18} />
            </div>
          </div>
          <Starburst className="spin-slow absolute bottom-[30%] left-[-2%] w-[15%] text-accent-dark" />
          <Sparks className="absolute top-[34%] left-[4%] w-[8%] -rotate-[30deg]" />
          <div className="reveal absolute right-0 bottom-[8%]" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <div className="flex items-center gap-3 rounded-full bg-surface py-2 pr-5 pl-2 text-[15px] font-bold shadow-[0_10px_40px_-10px_rgba(0,0,0,0.35)]">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent-dark text-crema">
                <BellRing className="size-4" />
              </span>
              Nuevo pedido · Mesa {featured.table}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TypesBand() {
  return (
    <div className="relative z-10 overflow-x-clip">
      <div className="-mx-4 -my-4 -rotate-[1.5deg]">
        <PausableMarquee items={TYPES} />
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <Section id="como" labelledBy="como-t">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            id="como-t"
            align="left"
            kicker="¿Cómo funciona?"
            title="Tú cocinas. El menú hace el resto."
            text="Sin papelitos ni cartas que se dañan. Es como tener un mesero más que nunca se equivoca de mesa."
          />
          <div className="-rotate-2 overflow-hidden rounded-[28px] bg-surface p-2.5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.4)]">
            <Image
              src={PHOTOS.mesera}
              alt="Mesera preparando una mesa en un restaurante"
              width={700}
              height={525}
              className="aspect-[4/3] w-full rounded-[20px] object-cover object-[50%_35%]"
            />
          </div>
        </div>
        <div>
          <ol className="flex flex-col">
            {STEPS.map((s, i) => (
              <li key={s.title} className="group border-b border-ink/15 py-9 first:pt-0">
                <div className="reveal flex gap-6 md:gap-10" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
                  <span className="font-mono text-base text-accent-dark">0{i + 1}</span>
                  <div>
                    <h3 className="text-3xl font-extrabold tracking-tight transition-colors group-hover:text-accent-deep md:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-md text-lg text-ink/80">{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <PillLink href="/registro" arrow className="mt-9">
            Crear mi menú
          </PillLink>
        </div>
      </div>
    </Section>
  );
}

/** Dos filas de celulares con menús de ejemplo, en sentidos opuestos (Magic UI Marquee + Iphone). */
export function Examples() {
  const half = Math.ceil(EXAMPLES.length / 2);
  const rows = [EXAMPLES, [...EXAMPLES.slice(half), ...EXAMPLES.slice(0, half)]];
  return (
    <Section id="ejemplos" labelledBy="ejemplos-t" className="overflow-hidden bg-surface" inner="max-w-none px-0 md:px-0">
      <div className="px-5">
        <SectionTitle
          id="ejemplos-t"
          kicker="Ejemplos"
          title="Un menú para cada restaurante"
          text="Panadería, asadero o comida de mar: cada menú lleva tu nombre, tus fotos y tu color."
        />
      </div>
      <div className="relative flex flex-col gap-8">
        {rows.map((row, i) => (
          <Marquee
            key={i}
            reverse={i === 1}
            pauseOnHover
            aria-hidden={i === 1 || undefined}
            className="[--duration:45s] [--gap:2rem] motion-reduce:overflow-x-auto"
            repeat={2}
          >
            {row.map((ex) => (
              <div key={ex.id} className="w-[200px] md:w-[230px]">
                <MenuPhone ex={ex} fontSize={17} className="drop-shadow-none" />
                <span className="mt-3 block text-center font-mono text-sm tracking-widest text-ink/80 uppercase">{ex.tag}</span>
              </div>
            ))}
          </Marquee>
        ))}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-surface" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-surface" />
      </div>
    </Section>
  );
}

const ICONS = { BellRing, QrCode, Image: ImageIcon, CircleSlash, Printer, Smartphone };

export function Features() {
  const [big, ...rest] = FEATURES;
  const BigIcon = ICONS[big.icon];
  return (
    <Section id="incluye" labelledBy="incluye-t">
      <SectionTitle
        id="incluye-t"
        kicker="Qué incluye"
        title={
          <>
            Todo para que tu cocina vaya{" "}
            <WordRotate className="inline-block text-accent-deep" words={["más rápido.", "en orden.", "tranquila.", "a tiempo."]} />
          </>
        }
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <article className="reveal relative col-span-2 flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[28px] bg-ink p-8 text-crema md:col-span-1 md:row-span-2 md:min-h-[420px]">
          <Image src={PHOTOS.chef} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
          <div className="relative">
            <BigIcon className="size-10 text-accent" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="mt-4 text-3xl font-extrabold tracking-tight">{big.title}</h3>
            <p className="mt-2 text-lg text-crema/90">{big.text}</p>
          </div>
        </article>
        {rest.map((f, i) => {
          const Icon = ICONS[f.icon];
          const isLast = i === rest.length - 1 && rest.length % 2 === 1;
          return (
            <article
              key={f.id}
              className={cn(
                "reveal group h-full rounded-[24px] p-5 transition-colors duration-300 hover:bg-accent md:rounded-[28px] md:p-7",
                i % 2 === 0 ? "bg-accent-soft" : "bg-surface",
                isLast && "col-span-2 md:col-span-3",
              )}
              style={{ "--d": `${0.05 * (i + 1)}s` } as React.CSSProperties}
            >
              <Icon className="size-8 transition-transform group-hover:-rotate-12 group-hover:scale-110" strokeWidth={1.75} aria-hidden="true" />
              <h3 className={cn("mt-6 text-xl leading-tight font-extrabold md:mt-8", isLast && "md:mt-4")}>{f.title}</h3>
              <p className="mt-1.5 text-base text-ink/80">{f.text}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export function Demo() {
  return (
    <Section id="probar" labelledBy="probar-t">
      <div className="reveal on-dark relative overflow-hidden rounded-[36px] bg-accent p-7 md:p-14">
        <div className="halftone absolute -top-10 -right-10 size-64 rounded-full opacity-30 [mask-image:radial-gradient(circle,black_35%,transparent_70%)]" aria-hidden="true" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-mono text-sm tracking-[0.2em] text-accent-dark uppercase">Pruébalo ya</p>
            <h2 id="probar-t" className="mt-4 text-5xl leading-[1.02] font-extrabold tracking-tight md:text-6xl">
              Haz de cuenta que eres el restaurante.
            </h2>
            <p className="mt-5 max-w-md text-xl text-ink/85">
              Entra al panel de ejemplo, abre el menú en tu celular, pide algo y mira cómo llega.
            </p>
            <ul className="mt-7 space-y-3 text-lg font-semibold">
              {["Sin registrarte", "Pedidos que llegan al instante", "QR listo para imprimir"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-ink text-crema">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] bg-surface p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] md:p-8">
            <p className="text-base text-ink/75">Correo</p>
            <p className="text-xl font-bold">demo@menuqr.app</p>
            <p className="mt-4 text-base text-ink/75">Contraseña</p>
            <p className="text-xl font-bold">SaborCosteno2026</p>
            <div className="mt-7 flex flex-col gap-3">
              <PillLink href="/entrar" variant="dark" arrow>
                Entrar al panel de ejemplo
              </PillLink>
              <PillLink href={DEMO} variant="outline">
                Abrir el menú de la mesa 5
              </PillLink>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** <details> nativo: accesible y funciona sin JavaScript. */
export function Faq() {
  return (
    <Section id="preguntas" labelledBy="preguntas-t" inner="max-w-4xl">
      <SectionTitle id="preguntas-t" kicker="Preguntas frecuentes" title="¿Tienes dudas?" />
      <div className="divide-y divide-ink/15 border-y border-ink/15">
        {FAQS.map((x, i) => (
          <details key={x.q} open={i === 0} className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-7 text-xl font-bold md:text-2xl [&::-webkit-details-marker]:hidden">
              {x.q}
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink transition-all group-open:rotate-45 group-open:border-accent group-open:bg-accent">
                <Plus className="size-5" aria-hidden="true" />
              </span>
            </summary>
            <p className="-mt-2 max-w-2xl pb-7 text-lg text-ink/80">{x.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-ink text-crema">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-4 text-lg text-crema/80">Menú digital con QR para restaurantes pequeños de Colombia.</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-lg text-crema/85" aria-label="Pie de página">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-12 items-center hover:text-accent">
                {l.label}
              </a>
            ))}
            <Link href="/entrar" className="inline-flex min-h-12 items-center hover:text-accent">Entrar</Link>
            <Link href="/registro" className="inline-flex min-h-12 items-center hover:text-accent">Crear mi menú</Link>
          </nav>
        </div>
        <svg viewBox="0 0 1000 230" className="pointer-events-none mt-16 w-full select-none" aria-hidden="true">
          <text x="500" y="200" textAnchor="middle" fontSize="290" fontWeight="900" letterSpacing="-12" fill="currentColor" className="text-crema/[0.06]">
            menuqr
          </text>
        </svg>
        <div className="flex flex-col items-center justify-between gap-2 border-t border-crema/10 py-6 font-mono text-sm text-crema/75 md:flex-row">
          <span>© {new Date().getFullYear()} MenuQR. Hecho en Colombia.</span>
          <span>
            Fotos: Unsplash ·{" "}
            <a href="https://github.com/Juan-Miguel-alvarado/menuqr" className="underline hover:text-accent">
              Código abierto
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
