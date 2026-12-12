import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  ClipboardList,
  CircleSlash,
  Image as ImageIcon,
  Plus,
  Printer,
  QrCode,
  Smartphone,
  Store,
  UtensilsCrossed,
  Clock,
  Wallet,
} from "lucide-react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Marquee } from "@/components/ui/marquee";
import { Logo } from "@/components/brand/Logo";
import { EXAMPLES, FAQS, STEPS, TYPES } from "@/data/landing";
import { cn } from "@/lib/utils";
import { MenuPhone } from "./MenuPhone";
import { PanelPreview } from "./PanelPreview";

const NAV = [
  { href: "#modulos", label: "Qué incluye" },
  { href: "#como", label: "Cómo funciona" },
  { href: "#ejemplos", label: "Ejemplos" },
  { href: "#preguntas", label: "Preguntas" },
];

const DEMO = "/r/fogon-de-la-abuela?mesa=5";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Etiqueta pequeña sobre los títulos. */
function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-sm font-medium tracking-wide text-accent-deep uppercase">{children}</p>;
}

function SectionHead({ id, kicker, title, text }: { id: string; kicker: string; title: string; text?: string }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-lg text-muted">{text}</p> : null}
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="MenuQR, inicio" className="rounded-lg">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-muted hover:bg-sidebar hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="btn-outline">Entrar</Link>
          <Link href="/registro" className="btn-dark hidden sm:inline-flex">Crear mi menú</Link>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="titulo" className="relative isolate overflow-hidden">
      <DotPattern className="-z-10 text-ink/10 [mask-image:radial-gradient(60%_50%_at_50%_0%,white,transparent)]" />
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 text-center md:pt-24">
        <p className="reveal inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-800">
          <span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />
          Gratis para restaurantes pequeños
        </p>
        <h1 id="titulo" className="reveal mx-auto mt-6 max-w-4xl text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-5xl md:text-7xl" style={d(0.08)}>
          Tu menú con QR y los pedidos de cada mesa, en un solo lugar.
        </h1>
        <p className="reveal mx-auto mt-6 max-w-2xl text-xl text-muted" style={d(0.16)}>
          El cliente escanea, ve los platos con foto y precio y te envía el pedido. Tú lo ves llegar al instante en tu panel.
        </p>
        <div className="reveal mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={d(0.24)}>
          <Link href="/registro" className="btn-dark min-h-14 px-7 text-lg">
            Crear mi menú gratis
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link href={DEMO} className="btn-outline min-h-14 px-7 text-lg">
            Ver un menú de ejemplo
          </Link>
        </div>

        <div className="reveal relative mx-auto mt-16 max-w-5xl text-left" style={d(0.32)}>
          <PanelPreview />
          <div className="absolute -right-4 -bottom-24 hidden w-[160px] md:block lg:-right-24 lg:w-[180px]">
            <MenuPhone ex={EXAMPLES[0]} fontSize={16} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TypesStrip() {
  return (
    <div className="border-y border-line bg-surface py-6" aria-label="Para qué negocios sirve">
      <p className="mb-4 text-center text-base text-muted">Sirve para cualquier negocio de comida</p>
      <Marquee pauseOnHover className="[--duration:40s] [--gap:0.75rem] motion-reduce:overflow-x-auto" repeat={3}>
        {TYPES.map((t) => (
          <span key={t} className="rounded-md border border-line bg-paper px-4 py-2 text-base font-medium whitespace-nowrap">
            {t}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

const STATS = [
  { label: "Para empezar", value: "10 min", sub: "de registro a menú listo", icon: Clock, tint: "bg-orange-50 text-orange-700" },
  { label: "Códigos QR", value: "1", sub: "por mesa, con su número", icon: QrCode, tint: "bg-sky-50 text-sky-700" },
  { label: "Apps por instalar", value: "0", sub: "funciona en el navegador", icon: Smartphone, tint: "bg-purple-50 text-purple-700" },
  { label: "Lo que pagas", value: "$0", sub: "gratis y de código abierto", icon: Wallet, tint: "bg-emerald-50 text-emerald-700" },
];

export function Stats() {
  return (
    <section aria-label="MenuQR en números" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map(({ label, value, sub, icon: Icon, tint }, i) => (
          <div key={label} className="reveal card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover" style={d(i * 0.05)}>
            <div className="flex items-center justify-between">
              <p className="text-base font-medium text-muted">{label}</p>
              <span className={cn("flex size-10 items-center justify-center rounded-lg", tint)}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-4xl font-bold tracking-tight tabular-nums">{value}</p>
            <p className="mt-1 text-base text-muted">{sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const MODULES = [
  {
    title: "Pedidos en tiempo real",
    text: "Llegan solos con el número de la mesa. Pásalos a “Preparando” y “Entregado”. Si quieres, suena un aviso.",
    icon: ClipboardList,
    color: "from-orange-50 to-orange-100/50",
    tint: "bg-orange-100 text-orange-700",
    links: ["Nuevos", "Preparando", "Entregados"],
  },
  { title: "Tu menú", text: "Categorías, platos, precios y fotos. Ordénalos arrastrando.", icon: UtensilsCrossed, color: "from-emerald-50 to-emerald-100/50", tint: "bg-emerald-100 text-emerald-700" },
  { title: "Códigos QR", text: "Uno por mesa. Descárgalos en PDF, cuatro por hoja.", icon: Printer, color: "from-sky-50 to-sky-100/50", tint: "bg-sky-100 text-sky-700" },
  { title: "Marca “agotado”", text: "Con un toque. El plato se ve, pero no se puede pedir.", icon: CircleSlash, color: "from-amber-50 to-amber-100/50", tint: "bg-amber-100 text-amber-800" },
  { title: "Fotos que cargan rápido", text: "Se achican solas para que el menú abra rápido en cualquier celular.", icon: ImageIcon, color: "from-purple-50 to-purple-100/50", tint: "bg-purple-100 text-purple-700" },
  {
    title: "Mi restaurante",
    text: "Nombre, logo, horario, color y número de WhatsApp. Tu menú se ve como tu negocio.",
    icon: Store,
    color: "from-slate-50 to-slate-100/50",
    tint: "bg-slate-200 text-slate-700",
    links: ["Logo", "Horario", "WhatsApp"],
  },
];

export function Modules() {
  return (
    <section id="modulos" aria-labelledby="modulos-t" className="scroll-mt-20 border-t border-line bg-surface py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead id="modulos-t" kicker="Qué incluye" title="Todo lo que tu restaurante necesita" text="Un panel sencillo, pensado para usarlo con prisa y desde el celular." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map(({ title, text, icon: Icon, color, tint, links }, i) => (
            <article
              key={title}
              className={cn("reveal group rounded-xl border border-line bg-gradient-to-br p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover", color)}
              style={d(i * 0.05)}
            >
              <span className={cn("flex size-11 items-center justify-center rounded-lg", tint)}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-base text-muted">{text}</p>
              {links ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {links.map((l) => (
                    <span key={l} className="rounded-md border border-line bg-surface px-2.5 py-0.5 text-sm font-medium">
                      {l}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="como" aria-labelledby="como-t" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead id="como-t" kicker="Cómo funciona" title="Listo en cuatro pasos" />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal card p-6" style={d(i * 0.06)}>
              <span className="flex size-10 items-center justify-center rounded-lg bg-ink font-mono text-base font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-base text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Celulares con menús de ejemplo que pasan solos (Magic UI Marquee + Iphone). */
export function Examples() {
  return (
    <section id="ejemplos" aria-labelledby="ejemplos-t" className="scroll-mt-20 overflow-hidden border-y border-line bg-surface py-24">
      <div className="px-5">
        <SectionHead id="ejemplos-t" kicker="Ejemplos" title="Un menú para cada restaurante" text="Panadería, asadero o comida de mar: cada menú lleva tu nombre, tus fotos y tu color." />
      </div>
      <div className="relative">
        <Marquee pauseOnHover className="[--duration:50s] [--gap:2rem] motion-reduce:overflow-x-auto" repeat={2}>
          {EXAMPLES.map((ex) => (
            <div key={ex.id} className="w-[200px] md:w-[220px]">
              <MenuPhone ex={ex} fontSize={17} className="drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)]" />
              <p className="mt-4 text-center">
                <span className="rounded-md border border-line bg-paper px-2.5 py-0.5 text-sm font-medium">{ex.tag}</span>
              </p>
            </div>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-surface" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-surface" />
      </div>
    </section>
  );
}

export function Demo() {
  return (
    <section aria-labelledby="probar-t" className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal on-dark relative isolate overflow-hidden rounded-2xl bg-ink p-8 text-white shadow-card md:p-12">
        <DotPattern className="-z-10 text-white/10 [mask-image:radial-gradient(60%_80%_at_100%_0%,white,transparent)]" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold">
              <BellRing className="size-4" aria-hidden="true" />
              Pruébalo sin registrarte
            </p>
            <h2 id="probar-t" className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
              Entra al panel de ejemplo y haz un pedido.
            </h2>
            <p className="mt-4 max-w-lg text-lg text-white/80">
              Abre el menú en tu celular, pide algo y mira cómo llega al panel en menos de un segundo.
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/5 p-6">
            <p className="text-base text-white/75">Correo</p>
            <p className="font-mono text-lg">demo@menuqr.app</p>
            <p className="mt-4 text-base text-white/75">Contraseña</p>
            <p className="font-mono text-lg">SaborCosteno2026</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/entrar" className="btn bg-white text-ink shadow-sm hover:bg-white/90">
                Entrar al panel de ejemplo
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href={DEMO} className="btn border border-white/30 text-white hover:bg-white/10">
                Abrir el menú de la mesa 5
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** <details> nativo: accesible y funciona sin JavaScript. */
export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-t" className="scroll-mt-20 pb-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead id="preguntas-t" kicker="Preguntas frecuentes" title="¿Tienes dudas?" />
        <div className="card divide-y divide-line">
          {FAQS.map((x, i) => (
            <details key={x.q} open={i === 0} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {x.q}
                <Plus className="size-5 shrink-0 text-muted transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="-mt-1 px-6 pb-5 text-base text-muted">{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-sidebar">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-base text-muted">Menú digital con QR para restaurantes pequeños de Colombia.</p>
        </div>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-2 text-base">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-12 items-center rounded-lg px-2 text-muted hover:text-ink">
              {l.label}
            </a>
          ))}
          <a href="https://github.com/Juan-Miguel-alvarado/menuqr" className="inline-flex min-h-12 items-center rounded-lg px-2 text-muted underline hover:text-ink">
            Código abierto
          </a>
        </nav>
      </div>
      <p className="border-t border-line py-5 text-center font-mono text-sm text-muted">© {new Date().getFullYear()} MenuQR · Hecho en Colombia · Fotos de Unsplash</p>
    </footer>
  );
}
