"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ClipboardList, ExternalLink, LogOut, QrCode, Store, UtensilsCrossed } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/panel/pedidos", label: "Pedidos", icon: ClipboardList },
  { href: "/panel/menu", label: "Menú", icon: UtensilsCrossed },
  { href: "/panel/qr", label: "Códigos QR", icon: QrCode },
  { href: "/panel/restaurante", label: "Mi restaurante", icon: Store },
] as const;

/** Armazón del panel: menú lateral en PC (como TLC Transport) y barra arriba en el celular. */
export function PanelShell({
  name,
  slug,
  email,
  children,
}: {
  name: string;
  slug: string;
  email: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const current = LINKS.find((l) => pathname.startsWith(l.href));

  async function logout() {
    await createClient().auth.signOut();
    router.replace("/entrar");
    router.refresh();
  }

  const nav = (
    <ul className="grid grid-cols-2 gap-1 lg:flex lg:flex-col">
      {LINKS.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-12 items-center gap-3 rounded-lg px-3 text-base font-medium transition-colors",
                active ? "bg-surface font-semibold text-ink shadow-card" : "text-muted hover:bg-surface/70 hover:text-ink",
              )}
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-dvh lg:flex">
      {/* Menú lateral */}
      <aside className="border-b border-line bg-sidebar lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-72 lg:shrink-0 lg:flex-col lg:border-r lg:border-b-0">
        <div className="flex items-center gap-3 px-4 py-4">
          <LogoMark className="size-10 rounded-[10px]" title="MenuQR" />
          <div className="min-w-0">
            <p className="truncate text-base leading-tight font-semibold">{name}</p>
            <p className="text-sm text-muted">Panel de MenuQR</p>
          </div>
        </div>
        <nav aria-label="Secciones del panel" className="px-3 pb-3 lg:flex-1 lg:pt-2">
          <p className="mb-2 hidden px-3 text-sm font-medium text-muted lg:block">Mi restaurante</p>
          {nav}
        </nav>
        <div className="hidden border-t border-line p-3 lg:block">
          <p className="truncate px-3 pb-2 text-sm text-muted">{email}</p>
          <button onClick={logout} className="flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-base font-medium text-muted hover:bg-surface hover:text-ink">
            <LogOut className="size-5" aria-hidden="true" />
            Salir
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Encabezado con migas */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/80 px-5 py-3 backdrop-blur lg:px-8">
          <nav aria-label="Ruta" className="text-base">
            <ol className="flex items-center gap-2">
              <li className="text-muted">Panel</li>
              <li aria-hidden="true" className="text-edge">/</li>
              <li className="font-semibold" aria-current="page">{current?.label ?? "Inicio"}</li>
            </ol>
          </nav>
          <div className="flex gap-2">
            <a href={`/r/${slug}`} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <ExternalLink aria-hidden="true" />
              Ver mi menú
            </a>
            <button onClick={logout} className="btn-outline lg:hidden">
              Salir
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
