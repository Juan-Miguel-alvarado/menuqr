"use client";

import { useReducedMotionSafe } from "@/lib/reduced-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { motion } from "motion/react";
import { STATUS_LABEL, formatCOP } from "@/lib/format";
import { clock, timeAgo } from "@/lib/time";
import type { Order, OrderStatus } from "@/lib/types";

type Props = { restaurantId: string; slug: string; initialOrders: Order[] };

const NEXT: Record<OrderStatus, { status: OrderStatus; label: string } | null> = {
  nuevo: { status: "en_preparacion", label: "Empezar a preparar" },
  en_preparacion: { status: "entregado", label: "Marcar como entregado" },
  entregado: null,
};

const COLUMNS: { status: OrderStatus; empty: string }[] = [
  { status: "nuevo", empty: "No hay pedidos nuevos." },
  { status: "en_preparacion", empty: "Nada en preparación." },
  { status: "entregado", empty: "Todavía no has entregado pedidos hoy." },
];

function beep() {
  try {
    const ctx = new AudioContext();
    [0, 0.25].forEach((t) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, ctx.currentTime + t);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + t);
      osc.stop(ctx.currentTime + t + 0.2);
    });
  } catch {
    /* sin sonido */
  }
}

export function OrdersBoard({ restaurantId, slug, initialOrders }: Props) {
  const [orders, setOrders] = useState(initialOrders);
  const [live, setLive] = useState<"conectando" | "en-vivo" | "sin-conexion">("conectando");
  const [sound, setSound] = useState(false);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [now, setNow] = useState(() => Date.now());
  const [error, setError] = useState<string | null>(null);
  const soundRef = useRef(sound);
  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    async function loadOne(id: string) {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(id, name, unit_price, quantity)")
        .eq("id", id)
        .single();
      return data as Order | null;
    }
    const channel = supabase
      .channel(`pedidos-${restaurantId}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders", filter: `restaurant_id=eq.${restaurantId}` },
        async (payload) => {
          const order = await loadOne((payload.new as Order).id);
          if (!order) return;
          setOrders((prev) => (prev.some((o) => o.id === order.id) ? prev : [order, ...prev]));
          setFresh((prev) => new Set(prev).add(order.id));
          if (soundRef.current) beep();
        },
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "orders", filter: `restaurant_id=eq.${restaurantId}` },
        (payload) => {
          const updated = payload.new as Order;
          setOrders((prev) => prev.map((o) => (o.id === updated.id ? { ...o, status: updated.status } : o)));
        },
      )
      .subscribe((status) => {
        if (!active) return;
        if (status === "SUBSCRIBED") setLive("en-vivo");
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") setLive("sin-conexion");
      });
    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [restaurantId]);

  const newCount = orders.filter((o) => o.status === "nuevo").length;
  useEffect(() => {
    document.title = newCount ? `(${newCount}) Pedidos · MenuQR` : "Pedidos · MenuQR";
  }, [newCount]);

  async function advance(order: Order) {
    const next = NEXT[order.status];
    if (!next) return;
    setError(null);
    const previous = orders;
    setOrders(orders.map((o) => (o.id === order.id ? { ...o, status: next.status } : o)));
    setFresh((prev) => {
      const s = new Set(prev);
      s.delete(order.id);
      return s;
    });
    const { error: dbError } = await createClient().from("orders").update({ status: next.status }).eq("id", order.id);
    if (dbError) {
      setOrders(previous);
      setError("No se pudo cambiar el estado. Revisa tu conexión.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Pedidos de hoy</h1>
          <p className="mt-1 flex items-center gap-2 text-lg" role="status">
            <span
              aria-hidden="true"
              className={`inline-block size-3 rounded-full ${live === "en-vivo" ? "bg-ok" : live === "conectando" ? "bg-warn" : "bg-danger"}`}
            />
            {live === "en-vivo"
              ? "En vivo: los pedidos nuevos aparecen solos."
              : live === "conectando"
                ? "Conectando…"
                : "Sin conexión. Recarga la página."}
          </p>
        </div>
        <button className={sound ? "btn-dark" : "btn-outline"} onClick={() => {
          setSound(!sound);
          if (!sound) beep();
        }} aria-pressed={sound}>
          {sound ? "Sonido activado" : "Activar sonido de aviso"}
        </button>
      </div>

      {error ? <p role="alert" className="mt-4 rounded-xl border-2 border-danger bg-red-50 p-4 text-lg text-danger">{error}</p> : null}

      {orders.length === 0 ? (
        <div className="card mt-8 p-6">
          <p className="text-xl font-bold">Aún no hay pedidos.</p>
          <p className="mt-2 text-lg text-muted">
            Cuando un cliente envíe un pedido desde el menú, aparecerá aquí al instante. Puedes probar abriendo{" "}
            <Link href={`/r/${slug}?mesa=1`} target="_blank" className="font-bold text-ink underline">tu menú como si fueras la mesa 1</Link>.
          </p>
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-5">
        {COLUMNS.map((col) => {
          const list = orders.filter((o) => o.status === col.status);
          const shown = col.status === "entregado" ? list.slice(0, 20) : [...list].reverse();
          return (
            <section key={col.status} aria-labelledby={`col-${col.status}`}>
              <h2 id={`col-${col.status}`} className="mb-3 flex items-center gap-3 text-2xl font-bold">
                {STATUS_LABEL[col.status]}
                <span className="rounded-full bg-ink px-3 py-0.5 text-base text-white">{list.length}</span>
              </h2>
              {shown.length === 0 ? <p className="text-lg text-muted">{col.empty}</p> : null}
              <ul className="space-y-4">
                {shown.map((order) => {
                  const next = NEXT[order.status];
                  const isFresh = fresh.has(order.id);
                  return (
                    <li key={order.id}>
                      <MaybeAnimate on={isFresh}>
                      <div
                      className={`card p-5 shadow-[0_10px_30px_-18px_rgba(22,18,14,0.35)] ${isFresh ? "border-brand ring-4 ring-brand/30" : ""} ${order.status === "entregado" ? "bg-paper" : ""}`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className="text-2xl font-bold whitespace-nowrap">Mesa {order.table_number}</p>
                        <p className="text-base text-muted">
                          {clock(order.created_at)} · {timeAgo(order.created_at, now)}
                        </p>
                      </div>
                      {isFresh ? <p className="mt-1 text-base font-bold text-brand">¡Acaba de llegar!</p> : null}
                      <ul className="mt-3 space-y-1 text-lg">
                        {(order.order_items ?? []).map((item) => (
                          <li key={item.id} className="flex justify-between gap-3">
                            <span>
                              <strong>{item.quantity} ×</strong> {item.name}
                            </span>
                            <span className="shrink-0 text-muted">{formatCOP(item.unit_price * item.quantity)}</span>
                          </li>
                        ))}
                      </ul>
                      {order.note ? (
                        <p className="mt-3 rounded-lg bg-paper p-3 text-lg">
                          <strong>Nota:</strong> {order.note}
                        </p>
                      ) : null}
                      <p className="mt-3 flex justify-between border-t border-line pt-3 text-lg font-bold">
                        <span>Total</span>
                        <span>{formatCOP(order.total)}</span>
                      </p>
                      {next ? (
                        <button className={`${order.status === "nuevo" ? "btn-primary" : "btn-dark"} mt-4 w-full`} onClick={() => advance(order)}>
                          {next.label}
                        </button>
                      ) : null}
                      </div>
                      </MaybeAnimate>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/** Solo los pedidos que acaban de llegar entran con animación. El envoltorio es siempre
 * el mismo para no perder el foco del botón al cambiar de estado. */
function MaybeAnimate({ on, children }: { on: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotionSafe();
  return (
    <motion.div
      initial={on && !reduce ? { scale: 0.9, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 40 }}
    >
      {children}
    </motion.div>
  );
}
