"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatCOP } from "@/lib/format";
import { orderTotal, whatsappLink } from "@/lib/whatsapp";
import type { CartLine, Restaurant } from "@/lib/types";

type Props = {
  restaurant: Restaurant;
  cart: CartLine[];
  initialTable: number | null;
  onClose: () => void;
  onChange: (dishId: string, delta: number) => void;
  onSent: (table: number | null, total: number) => void;
};

export function OrderSheet({ restaurant, cart, initialTable, onClose, onChange, onSent }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tableText, setTableText] = useState(initialTable ? String(initialTable) : "");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    if (cart.length === 0) onClose();
  }, [cart.length, onClose]);

  const total = orderTotal(cart);
  const table = /^\d{1,3}$/.test(tableText) ? Number(tableText) : null;
  const tableValid = table !== null && table >= 1 && table <= restaurant.tables_count;

  async function send() {
    if (!tableValid) {
      setError(`Escribe el número de tu mesa (de 1 a ${restaurant.tables_count}).`);
      return;
    }
    setSending(true);
    setError(null);
    const supabase = createClient();
    const { data, error: rpcError } = await supabase.rpc("place_order", {
      p_slug: restaurant.slug,
      p_table: table,
      p_items: cart.map((l) => ({ dish_id: l.dishId, quantity: l.quantity })),
      p_note: note.trim(),
    });
    setSending(false);
    if (rpcError) {
      // P0001 = mensajes propios de place_order (en español y pensados para el cliente).
      setError(
        rpcError.code === "P0001"
          ? `${rpcError.message}.`
          : "No pudimos enviar el pedido. Revisa tu conexión e inténtalo otra vez.",
      );
      return;
    }
    onSent(table, (data as { total?: number } | null)?.total ?? total);
  }

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="pedido-titulo"
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-surface p-0 text-ink backdrop:bg-black/50 sm:m-auto sm:max-w-xl sm:rounded-3xl"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <h2 id="pedido-titulo" className="text-2xl font-bold">
            Tu pedido
          </h2>
          <button className="btn-outline" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <ul className="mt-5 divide-y divide-line">
          {cart.map((line) => (
            <li key={line.dishId} className="py-4">
              <div className="flex items-start justify-between gap-4">
                <p className="text-lg font-bold">
                  {line.quantity} × {line.name}
                </p>
                <p className="shrink-0 text-lg font-bold">{formatCOP(line.price * line.quantity)}</p>
              </div>
              <div className="mt-2 flex gap-2">
                <button className="btn-outline min-h-12 px-4" onClick={() => onChange(line.dishId, -1)}>
                  Quitar uno
                </button>
                <button className="btn-outline min-h-12 px-4" onClick={() => onChange(line.dishId, 1)}>
                  Agregar otro
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex items-center justify-between border-t-2 border-ink pt-4 text-xl font-bold">
          <span>Total</span>
          <span>{formatCOP(total)}</span>
        </div>

        <div className="mt-6 space-y-5">
          {initialTable ? (
            <p className="text-lg">
              Mesa: <strong>{initialTable}</strong>
            </p>
          ) : (
            <div>
              <label htmlFor="mesa" className="label">
                ¿En qué mesa estás?
              </label>
              <input
                id="mesa"
                className="field max-w-40"
                inputMode="numeric"
                pattern="[0-9]*"
                value={tableText}
                onChange={(e) => setTableText(e.target.value.replace(/\D/g, "").slice(0, 3))}
                placeholder="Ej: 4"
              />
              <p className="mt-1 text-base text-muted">El número está en el código QR o en la mesa.</p>
            </div>
          )}
          <div>
            <label htmlFor="nota" className="label">
              ¿Algo que debamos saber? <span className="font-normal text-muted">(opcional)</span>
            </label>
            <textarea
              id="nota"
              className="field min-h-24"
              maxLength={300}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej: sin cebolla, bien frío"
            />
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-5 rounded-xl border-2 border-danger bg-red-50 p-4 text-lg text-danger">
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3">
          <button className="btn-primary min-h-14 text-lg" onClick={send} disabled={sending}>
            {sending ? "Enviando…" : "Enviar pedido a la cocina"}
          </button>
          {restaurant.whatsapp ? (
            <a
              className="btn-outline min-h-14 text-lg"
              href={whatsappLink(restaurant.whatsapp, restaurant.name, table, cart, note.trim())}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir por WhatsApp
            </a>
          ) : null}
          <button className="btn min-h-12 text-ink underline" onClick={onClose}>
            Seguir viendo el menú
          </button>
        </div>
      </div>
    </dialog>
  );
}
