import { cn } from "@/lib/utils";

/** Marca de MenuQR: el marcador de un código QR que se vuelve plato. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10 shrink-0", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <rect width="64" height="64" rx="16" fill="#16120E" />
      {/* marcador QR */}
      <rect x="10.5" y="10.5" width="17" height="17" rx="4.5" fill="none" stroke="#FF7A1A" strokeWidth="3" />
      <rect x="15.5" y="15.5" width="7" height="7" rx="2" fill="#FF7A1A" />
      {/* módulos */}
      <rect x="10" y="36" width="6" height="6" rx="1.5" fill="#FBF6EC" />
      <rect x="18" y="44" width="6" height="6" rx="1.5" fill="#FBF6EC" />
      <rect x="10" y="48" width="6" height="6" rx="1.5" fill="#FBF6EC" opacity=".55" />
      <rect x="36" y="10" width="6" height="6" rx="1.5" fill="#FBF6EC" />
      <rect x="46" y="16" width="6" height="6" rx="1.5" fill="#FBF6EC" opacity=".55" />
      {/* plato */}
      <circle cx="42" cy="42" r="14" fill="none" stroke="#FBF6EC" strokeWidth="3" />
      <g fill="#FF7A1A"><rect x="37" y="33" width="2.2" height="7" rx="1.1" /><rect x="40.9" y="33" width="2.2" height="7" rx="1.1" /><rect x="44.8" y="33" width="2.2" height="7" rx="1.1" /><path d="M37 38.5h10v1.5a5 5 0 0 1-5 5 5 5 0 0 1-5-5z" /><rect x="40.6" y="43" width="2.8" height="9" rx="1.4" /></g>
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={tone === "light" ? "rounded-[10px] ring-1 ring-white/20" : undefined} />
      <span className={cn("text-2xl font-extrabold tracking-tight", tone === "light" ? "text-crema" : "text-noche")}>
        Menu<span className="ml-0.5 rounded-md bg-mango px-1.5 text-noche">QR</span>
      </span>
    </span>
  );
}
