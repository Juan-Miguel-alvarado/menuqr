import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const FOTO = "https://images.unsplash.com/photo-1577219492769-b63a779fac28?w=1400&q=70&auto=format&fit=crop";

/** Entrar y registro: foto a la izquierda y el formulario a la derecha. */
export function AuthShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image src={FOTO} alt="Cocinero preparando platos en la cocina de un restaurante" fill priority sizes="50vw" className="object-cover" />
      </div>
      <div className="flex flex-col px-6 py-8">
        <header>
          <Link href="/" aria-label="MenuQR, ir al inicio" className="inline-flex rounded-lg">
            <Logo />
          </Link>
        </header>
        <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1.5 mb-6 text-[15px] text-muted">{intro}</p>
          {children}
        </main>
      </div>
    </div>
  );
}
