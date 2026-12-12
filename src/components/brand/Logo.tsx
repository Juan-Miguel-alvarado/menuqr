import { cn } from "@/lib/utils";

/** Marca de MenuQR: la esquina de un código QR, en un cuadro oscuro. Simple a propósito. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-7 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <rect width="32" height="32" rx="8" fill="#1C1B19" />
      <rect x="8.5" y="8.5" width="15" height="15" rx="4" fill="none" stroke="#FAFAF8" strokeWidth="3" />
      <rect x="13" y="13" width="6" height="6" rx="1.5" fill="#F97316" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-lg font-semibold tracking-tight",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      <LogoMark />
      menuqr
    </span>
  );
}
