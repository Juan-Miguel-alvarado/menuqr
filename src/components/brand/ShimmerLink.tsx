import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** El botón con brillo de Magic UI (ShimmerButton), pero como enlace real. */
export function ShimmerLink({
  href,
  children,
  className,
  background = "#ff7a1a",
  shimmerColor = "#ffffff",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  background?: string;
  shimmerColor?: string;
}) {
  return (
    <Link
      href={href}
      style={
        {
          "--spread": "90deg",
          "--shimmer-color": shimmerColor,
          "--radius": "16px",
          "--speed": "3s",
          "--cut": "0.08em",
          "--bg": background,
        } as CSSProperties
      }
      className={cn(
        "group relative z-0 inline-flex min-h-14 items-center justify-center overflow-hidden px-7 text-lg font-extrabold [border-radius:var(--radius)] [background:var(--bg)]",
        "transform-gpu transition-transform duration-300 ease-in-out hover:-translate-y-0.5 active:translate-y-px",
        className,
      )}
    >
      <div className="@container-[size] absolute inset-0 -z-30 overflow-visible blur-[2px] motion-reduce:hidden">
        <div className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]">
          <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </div>
      </div>
      <span className="relative">{children}</span>
      <div className="absolute inset-0 size-full shadow-[inset_0_-8px_10px_#ffffff2f] transition-all duration-300 group-hover:shadow-[inset_0_-6px_10px_#ffffff4f] [border-radius:var(--radius)]" />
      <div className="absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]" />
    </Link>
  );
}
