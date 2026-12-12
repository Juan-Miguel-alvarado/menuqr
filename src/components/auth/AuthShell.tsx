import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BlurFade } from "@/components/ui/blur-fade";
import { DotPattern } from "@/components/ui/dot-pattern";

export function AuthShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="relative isolate overflow-hidden bg-noche px-6 py-6 text-crema lg:flex lg:flex-col lg:justify-between lg:p-12">
        <DotPattern className="-z-10 text-crema/15 [mask-image:radial-gradient(70%_70%_at_20%_20%,white,transparent)]" />
        <div className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-mango/25 blur-3xl" aria-hidden="true" />
        <Link href="/" aria-label="MenuQR, ir al inicio" className="inline-block">
          <Logo tone="light" />
        </Link>
        <div className="hidden lg:block">
          <p className="max-w-md text-5xl leading-[1.05] font-extrabold tracking-tight">
            Menos papel. <span className="text-mango">Más pedidos.</span>
          </p>
          <p className="mt-4 max-w-md text-xl text-crema/80">Tu menú con QR y los pedidos de cada mesa, en tiempo real.</p>
        </div>
        <p className="hidden text-base text-crema/70 lg:block">Hecho en Colombia</p>
      </aside>
      <main className="flex items-center justify-center px-6 py-10 lg:px-12">
        <BlurFade className="w-full max-w-md">
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 mb-8 text-lg text-muted">{intro}</p>
          {children}
        </BlurFade>
      </main>
    </div>
  );
}
