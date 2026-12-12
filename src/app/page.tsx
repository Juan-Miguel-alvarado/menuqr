import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Iphone } from "@/components/ui/iphone";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Logo } from "@/components/brand/Logo";
import { ShimmerLink } from "@/components/brand/ShimmerLink";
import { LiveOrders } from "@/components/landing/LiveOrders";
import { cn } from "@/lib/utils";

const DISHES = [
  "Arepa de huevo", "Bandeja paisa", "Mojarra frita", "Sancocho", "Ajiaco", "Jugo de lulo",
  "Patacón con hogao", "Empanadas", "Limonada de coco", "Changua", "Cazuela de mariscos", "Tinto",
];

const STEPS = [
  { n: "01", title: "Registra tu restaurante", text: "Con tu correo. Escribe el nombre y cuántas mesas tienes." },
  { n: "02", title: "Sube tus platos", text: "Nombre, precio y foto. Marca “agotado” con un solo toque." },
  { n: "03", title: "Imprime tus QR", text: "Un código por mesa, listo para recortar. Y a recibir pedidos." },
];

const STATS = [
  { value: 10, suffix: " min", label: "para tener tu menú listo" },
  { value: 1, suffix: " QR", label: "por mesa: el pedido llega con su número" },
  { value: 18, suffix: " px", label: "de letra mínima, para leer sin gafas" },
];

export default function Home() {
  return (
    <div className="min-h-dvh bg-crema">
      {/* HERO */}
      <div className="relative isolate overflow-hidden bg-noche text-crema">
        <AnimatedGridPattern
          numSquares={36}
          maxOpacity={0.18}
          duration={3}
          className={cn("-z-10 fill-mango/20 stroke-white/[0.06] [mask-image:radial-gradient(70%_60%_at_30%_30%,white,transparent)]")}
        />
        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
          <Logo tone="light" />
          <Link href="/entrar" className="btn min-h-12 border-2 border-crema/70 text-crema hover:bg-crema hover:text-noche">
            Entrar
          </Link>
        </header>

        <section aria-labelledby="titulo" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-8 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:pt-16 lg:pb-28">
          <div>
            <BlurFade delay={0.05}>
              <p className="inline-flex items-center gap-2 rounded-full border border-crema/25 bg-crema/5 px-4 py-1.5 text-base font-bold">
                <span className="size-2 rounded-full bg-mango" aria-hidden="true" />
                Para restaurantes pequeños de Colombia
              </p>
            </BlurFade>
            <BlurFade delay={0.15}>
              <h1 id="titulo" className="mt-6 text-[2.75rem] leading-[0.98] font-extrabold tracking-tight sm:text-7xl">
                Tu menú, en el celular de{" "}
                <span className="relative whitespace-nowrap text-mango">
                  cada mesa
                  <svg viewBox="0 0 300 20" className="absolute -bottom-3 left-0 w-full" aria-hidden="true">
                    <path d="M4 14 C 80 4, 200 4, 296 12" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
                .
              </h1>
            </BlurFade>
            <BlurFade delay={0.25}>
              <p className="mt-8 max-w-xl text-xl leading-relaxed text-crema/85">
                El cliente escanea el código, ve los platos con foto y precio, y te envía el pedido. Tú lo ves llegar al instante.
                Sin instalar nada.
              </p>
            </BlurFade>
            <BlurFade delay={0.35}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ShimmerLink href="/registro" className="text-noche">Registrar mi restaurante</ShimmerLink>
                <Link href="/r/sabor-costeno?mesa=5" className="btn min-h-14 border-2 border-crema/70 text-lg text-crema hover:bg-crema hover:text-noche">
                  Ver un menú de ejemplo
                </Link>
              </div>
              <p className="mt-5 text-base text-crema/75">Gratis. Sin tarjeta. En español.</p>
            </BlurFade>
          </div>

          <BlurFade delay={0.3} direction="left" className="relative mx-auto w-full max-w-[300px]">
            <div className="absolute -inset-10 -z-10 rounded-full bg-mango/25 blur-3xl" aria-hidden="true" />
            <Iphone src="/screens/menu.png" className="drop-shadow-2xl" />
            <div className="absolute -bottom-6 -left-3 w-56 overflow-hidden rounded-2xl bg-surface p-4 text-noche shadow-2xl sm:-left-20 sm:w-60">
              <p className="text-sm font-bold text-ok">● Nuevo pedido</p>
              <p className="mt-1 text-lg font-extrabold">Mesa 5 · $21.000</p>
              <p className="text-sm text-muted">2 × Arepa de huevo, 1 × Limonada</p>
              <BorderBeam size={70} duration={5} colorFrom="#ff7a1a" colorTo="#16120e" />
            </div>
          </BlurFade>
        </section>
      </div>

      {/* CINTA DE PLATOS */}
      <div className="border-y-2 border-noche bg-mango py-4 text-noche" aria-hidden="true">
        <Marquee className="[--duration:35s] [--gap:2.5rem]" repeat={3}>
          {DISHES.map((d) => (
            <span key={d} className="flex items-center gap-10 text-2xl font-extrabold whitespace-nowrap">
              {d} <span className="text-noche/50">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <main>
        {/* PASOS */}
        <section aria-labelledby="pasos" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <BlurFade inView>
            <p className="text-lg font-bold text-[#9a3d00]">Así de fácil</p>
            <h2 id="pasos" className="mt-2 max-w-2xl text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
              De la cocina al QR en menos de 10 minutos.
            </h2>
          </BlurFade>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.n}>
                <BlurFade inView delay={0.1 + i * 0.12} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-transform duration-300 hover:-translate-y-1">
                  <p className="text-6xl font-extrabold text-mango" aria-hidden="true">{s.n}</p>
                  <h3 className="mt-6 text-2xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-lg text-muted">{s.text}</p>
                </div>
                </BlurFade>
              </li>
            ))}
          </ol>
        </section>

        {/* PEDIDOS EN VIVO */}
        <section aria-labelledby="vivo" className="relative isolate overflow-hidden border-y border-line bg-paper">
          <DotPattern className="-z-10 text-noche/15 [mask-image:radial-gradient(60%_70%_at_80%_50%,white,transparent)]" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
            <BlurFade inView>
              <p className="text-lg font-bold text-[#9a3d00]">En tiempo real</p>
              <h2 id="vivo" className="mt-2 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
                Los pedidos llegan solos, con el número de la mesa.
              </h2>
              <p className="mt-6 max-w-lg text-xl text-muted">
                Sin papelitos ni gritos a la cocina. Toca “Empezar a preparar” y luego “Entregado”. Si quieres, suena un aviso.
              </p>
              <dl className="mt-10 grid gap-6 sm:grid-cols-3">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-4xl font-extrabold tracking-tight">
                      <NumberTicker value={s.value} className="text-noche" />
                      {s.suffix}
                    </dd>
                    <dd className="mt-1 text-base text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </BlurFade>
            <div className="mx-auto h-[460px] w-full max-w-md overflow-hidden [mask-image:linear-gradient(to_bottom,white_75%,transparent)]">
              <LiveOrders />
            </div>
          </div>
        </section>

        {/* DEMO */}
        <section className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <BlurFade inView>
            <div className="relative overflow-hidden rounded-[2rem] bg-noche p-8 text-crema sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Pruébalo como si fueras el restaurante.</h2>
                  <p className="mt-4 max-w-xl text-xl text-crema/85">
                    Entra al panel de ejemplo, abre el menú en otro celular, haz un pedido y mira cómo llega.
                  </p>
                </div>
                <div className="rounded-2xl border border-crema/20 bg-crema/5 p-6">
                  <p className="text-base text-crema/75">Correo</p>
                  <p className="text-xl font-bold">demo@menuqr.app</p>
                  <p className="mt-3 text-base text-crema/75">Contraseña</p>
                  <p className="text-xl font-bold">SaborCosteno2026</p>
                  <Link href="/entrar" className="btn-mango mt-6 w-full min-h-14 text-lg">Entrar al panel de ejemplo</Link>
                </div>
              </div>
              <BorderBeam size={260} duration={9} colorFrom="#ff7a1a" colorTo="#fbf6ec" borderWidth={2} />
            </div>
          </BlurFade>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p className="text-base text-muted">
            Hecho en Colombia ·{" "}
            <a href="https://github.com/Juan-Miguel-alvarado/menuqr" className="font-bold text-noche underline">Código abierto</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
