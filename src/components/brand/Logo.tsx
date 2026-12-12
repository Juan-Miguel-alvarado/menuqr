import { cn } from "@/lib/utils";

/** Marca de MenuQR: el marcador de un código QR que se vuelve plato. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10 shrink-0", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <rect width="64" height="64" rx="16" fill="#211C18" />
      {/* marcador QR */}
      <rect x="10.5" y="10.5" width="17" height="17" rx="4.5" fill="none" stroke="#E3A27C" strokeWidth="3" />
      <rect x="15.5" y="15.5" width="7" height="7" rx="2" fill="#E3A27C" />
      {/* módulos */}
      <rect x="10" y="36" width="6" height="6" rx="1.5" fill="#F5EFE7" />
      <rect x="18" y="44" width="6" height="6" rx="1.5" fill="#F5EFE7" />
      <rect x="10" y="48" width="6" height="6" rx="1.5" fill="#F5EFE7" opacity=".55" />
      <rect x="36" y="10" width="6" height="6" rx="1.5" fill="#F5EFE7" />
      <rect x="46" y="16" width="6" height="6" rx="1.5" fill="#F5EFE7" opacity=".55" />
      {/* plato */}
      <circle cx="42" cy="42" r="14" fill="none" stroke="#F5EFE7" strokeWidth="3" />
      <g fill="#E3A27C"><rect x="37" y="33" width="2.2" height="7" rx="1.1" /><rect x="40.9" y="33" width="2.2" height="7" rx="1.1" /><rect x="44.8" y="33" width="2.2" height="7" rx="1.1" /><path d="M37 38.5h10v1.5a5 5 0 0 1-5 5 5 5 0 0 1-5-5z" /><rect x="40.6" y="43" width="2.8" height="9" rx="1.4" /></g>
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "group inline-flex items-center gap-2.5 text-[1.65rem] font-extrabold tracking-[-0.03em]",
        tone === "light" ? "text-crema" : "text-ink",
        className,
      )}
    >
      <LogoMark className="size-10 rounded-[11px] transition-transform duration-500 group-hover:-rotate-6 motion-reduce:transition-none" />
      <span>
        menuqr<span className="text-accent-deep">.</span>
      </span>
    </span>
  );
}
