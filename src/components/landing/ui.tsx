import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-accent text-ink hover:bg-accent-dark hover:text-crema",
  outline: "border-[1.5px] border-ink bg-transparent text-ink hover:bg-ink hover:text-crema",
  dark: "bg-ink text-crema hover:bg-accent-dark",
  light: "border-[1.5px] border-crema/70 text-crema hover:bg-crema hover:text-ink",
};

/** Botón redondo de la marca, siempre como enlace. `arrow` agrega una flecha que se mueve. */
export function PillLink({
  href,
  variant = "primary",
  size = "lg",
  arrow = false,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 active:scale-[0.97]",
        size === "lg" ? "min-h-14 px-8 text-lg" : "min-h-12 px-6 text-base",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow ? <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" /> : null}
    </Link>
  );
}

/** Contenedor de sección: ancho máximo y espacio arriba y abajo. */
export function Section({
  id,
  className,
  inner,
  children,
  labelledBy,
}: {
  id?: string;
  className?: string;
  inner?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative scroll-mt-20 py-24 md:py-32", className)}>
      <div className={cn("mx-auto max-w-7xl px-5 md:px-8", inner)}>{children}</div>
    </section>
  );
}

/** Título de sección: etiqueta en mono, título grande y texto opcional. */
export function SectionTitle({
  id,
  kicker,
  title,
  text,
  align = "center",
  className,
}: {
  id: string;
  kicker: string;
  title: React.ReactNode;
  text?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={cn("reveal mb-14 max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="font-mono text-sm tracking-[0.2em] text-accent-dark uppercase">{kicker}</p>
      <h2 id={id} className="mt-4 text-4xl leading-[1.02] font-extrabold tracking-tight md:text-6xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-lg text-ink/80 md:text-xl">{text}</p> : null}
    </div>
  );
}
