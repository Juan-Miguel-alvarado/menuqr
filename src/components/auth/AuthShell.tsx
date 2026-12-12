import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { DotPattern } from "@/components/ui/dot-pattern";

/** Pantalla de entrar y registro: una tarjeta centrada, como el login de TLC Transport. */
export function AuthShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <DotPattern className="-z-10 text-ink/10 [mask-image:radial-gradient(50%_50%_at_50%_45%,white,transparent)]" />
      <header className="mb-8">
        <Link href="/" aria-label="MenuQR, ir al inicio" className="rounded-lg">
          <Logo />
        </Link>
      </header>
      <main className="reveal card w-full max-w-sm p-6">
        <h1 className="text-center text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1.5 mb-6 text-center text-[15px] text-muted">{intro}</p>
        {children}
      </main>
      <footer className="mt-8 text-sm text-muted">Hecho en Colombia</footer>
    </div>
  );
}
