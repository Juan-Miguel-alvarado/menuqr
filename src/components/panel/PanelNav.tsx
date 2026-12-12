"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LogoMark } from "@/components/brand/Logo";

const LINKS = [
  { href: "/panel/pedidos", label: "Pedidos" },
  { href: "/panel/menu", label: "Menú" },
  { href: "/panel/qr", label: "Códigos QR" },
  { href: "/panel/restaurante", label: "Mi restaurante" },
] as const;

export function PanelNav({ name, slug }: { name: string; slug: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await createClient().auth.signOut();
    router.replace("/entrar");
    router.refresh();
  }

  return (
    <header className="border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 pt-5">
        <Link href="/panel/pedidos" className="flex items-center gap-3">
          <LogoMark className="size-10" title="MenuQR" />
          <span className="text-xl font-extrabold tracking-tight">{name}</span>
        </Link>
        <div className="flex gap-2">
          <a href={`/r/${slug}`} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-12 px-4">
            Ver mi menú
          </a>
          <button onClick={logout} className="btn min-h-12 px-4 underline">Salir</button>
        </div>
      </div>
      <nav aria-label="Secciones del panel" className="mx-auto max-w-5xl px-5">
        <ul className="grid grid-cols-2 gap-x-1 pt-3 sm:flex">
          {LINKS.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-center border-b-4 px-3 sm:px-4 text-base font-bold whitespace-nowrap ${
                    active ? "border-brand text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
