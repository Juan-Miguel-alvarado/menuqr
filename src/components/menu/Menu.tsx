"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { formatCOP, normalize } from "@/lib/format";
import { orderTotal } from "@/lib/whatsapp";
import type { CartLine, Category, Dish, Restaurant } from "@/lib/types";
import { OrderSheet } from "./OrderSheet";

type Props = {
  restaurant: Restaurant;
  categories: Category[];
  dishes: Dish[];
  initialTable: number | null;
};

export function Menu({ restaurant, categories, dishes, initialTable }: Props) {
  const storageKey = `menuqr:cart:${restaurant.slug}`;
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<{ table: number | null; total: number } | null>(null);

  // El pedido se guarda en el celular por si se recarga la página.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]") as CartLine[];
      // Nombre y precio siempre se toman del menú actual, no de lo guardado.
      const valid = saved.flatMap((l) => {
        const d = dishes.find((x) => x.id === l.dishId && x.available);
        return d ? [{ dishId: d.id, name: d.name, price: d.price, quantity: l.quantity }] : [];
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect -- leer localStorage solo es posible después de montar
      if (valid.length) setCart(valid);
    } catch {
      /* ignorar */
    }
  }, [storageKey, dishes]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, storageKey]);

  const q = normalize(query);
  const visible = useMemo(
    () => (q ? dishes.filter((d) => normalize(`${d.name} ${d.description}`).includes(q)) : dishes),
    [dishes, q],
  );
  const groups = categories
    .map((c) => ({ category: c, items: visible.filter((d) => d.category_id === c.id) }))
    .filter((g) => g.items.length > 0);

  const count = cart.reduce((n, l) => n + l.quantity, 0);
  const total = orderTotal(cart);

  function change(dish: Dish, delta: number) {
    setCart((prev) => {
      const line = prev.find((l) => l.dishId === dish.id);
      if (!line) {
        return delta > 0 ? [...prev, { dishId: dish.id, name: dish.name, price: dish.price, quantity: 1 }] : prev;
      }
      const quantity = Math.min(50, line.quantity + delta);
      return quantity <= 0 ? prev.filter((l) => l.dishId !== dish.id) : prev.map((l) => (l.dishId === dish.id ? { ...l, quantity } : l));
    });
  }

  if (sent) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6 py-12">
        <p className="text-lg font-bold text-ok">Pedido enviado</p>
        <h1 className="text-4xl font-bold leading-tight">¡Listo! La cocina ya recibió tu pedido.</h1>
        <p className="text-xl">
          {sent.table ? <>Te lo llevamos a la <strong>mesa {sent.table}</strong>. </> : null}
          Total a pagar: <strong>{formatCOP(sent.total)}</strong>.
        </p>
        <p className="text-lg text-muted">Si necesitas algo más, puedes hacer otro pedido o llamar al mesero.</p>
        <button className="btn-primary self-start" onClick={() => setSent(null)}>
          Volver al menú
        </button>
      </main>
    );
  }

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-5 pt-6 pb-5">
          {restaurant.logo_url ? (
            <Image
              src={restaurant.logo_url}
              alt={`Logo de ${restaurant.name}`}
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-2xl object-cover"
              priority
            />
          ) : null}
          <div className="min-w-0">
            <h1 className="text-3xl font-bold leading-tight">{restaurant.name}</h1>
            {restaurant.schedule ? <p className="text-base text-muted">{restaurant.schedule}</p> : null}
          </div>
        </div>
        {initialTable ? (
          <div className="mx-auto max-w-2xl px-5 pb-5">
            <p className="inline-block rounded-full bg-brand px-4 py-1 text-base font-bold text-white">
              Estás en la mesa {initialTable}
            </p>
          </div>
        ) : null}
      </header>

      <div role="search" className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-2xl px-5 pt-4 pb-3">
          <label htmlFor="buscar" className="label">
            Buscar un plato
          </label>
          <input
            id="buscar"
            type="search"
            className="field"
            placeholder="Ej: arepa, jugo, pescado"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
          />
          {!q && categories.length > 1 ? (
            <nav aria-label="Categorías del menú" className="-mx-5 mt-3 overflow-x-auto px-5">
              <ul className="flex gap-2 pb-1">
                {categories.map((c) => (
                  <li key={c.id} className="shrink-0">
                    <a
                      href={`#cat-${c.id}`}
                      className="inline-flex min-h-12 items-center rounded-full border-2 border-ink bg-surface px-4 text-base font-bold whitespace-nowrap hover:bg-ink hover:text-white"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>

      <main className="mx-auto max-w-2xl px-5 pt-6 pb-40">
        {q ? (
          <p className="mb-4 text-base text-muted" role="status">
            {visible.length === 0
              ? `No encontramos platos con “${query}”.`
              : `${visible.length} ${visible.length === 1 ? "plato encontrado" : "platos encontrados"}`}
          </p>
        ) : null}

        {dishes.length === 0 ? (
          <p className="text-lg text-muted">Este restaurante todavía no ha publicado su menú.</p>
        ) : null}

        {groups.map(({ category, items }) => (
          <section key={category.id} id={`cat-${category.id}`} className="scroll-mt-48 pb-8" aria-labelledby={`h-${category.id}`}>
            <h2 id={`h-${category.id}`} className="mb-4 text-2xl font-bold">
              {category.name}
            </h2>
            <ul className="space-y-4">
              {items.map((dish) => {
                const qty = cart.find((l) => l.dishId === dish.id)?.quantity ?? 0;
                return (
                  <li key={dish.id} className="card overflow-hidden">
                    {dish.image_url ? (
                      <div className="relative aspect-[16/9] bg-line/50">
                        <Image
                          src={dish.image_url}
                          alt={dish.name}
                          fill
                          sizes="(max-width: 672px) 100vw, 672px"
                          className={`object-cover ${dish.available ? "" : "grayscale"}`}
                          loading="lazy"
                        />
                      </div>
                    ) : null}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-xl font-bold leading-snug">{dish.name}</h3>
                        <p className="shrink-0 text-xl font-bold">{formatCOP(dish.price)}</p>
                      </div>
                      {dish.description ? <p className="mt-1 text-lg text-muted">{dish.description}</p> : null}
                      <div className="mt-4">
                        {!dish.available ? (
                          <p className="inline-block rounded-lg bg-line px-3 py-2 text-base font-bold text-ink">
                            Agotado por hoy
                          </p>
                        ) : qty === 0 ? (
                          <button className="btn-primary w-full sm:w-auto" onClick={() => change(dish, 1)}>
                            Agregar al pedido
                          </button>
                        ) : (
                          <div className="flex items-center gap-3" role="group" aria-label={`Cantidad de ${dish.name}`}>
                            <button className="btn-outline" onClick={() => change(dish, -1)}>
                              Quitar uno
                            </button>
                            <span className="min-w-16 text-center text-xl font-bold" aria-live="polite">
                              {qty} {qty === 1 ? "plato" : "platos"}
                            </span>
                            <button className="btn-primary" onClick={() => change(dish, 1)}>
                              Agregar otro
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>

      {count > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 p-4 backdrop-blur" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
          <div className="mx-auto max-w-2xl">
            <button className="btn-primary min-h-14 w-full justify-between text-lg" onClick={() => setOpen(true)}>
              <span>Ver mi pedido ({count})</span>
              <span>{formatCOP(total)}</span>
            </button>
          </div>
        </div>
      ) : null}

      {open ? (
        <OrderSheet
          restaurant={restaurant}
          cart={cart}
          initialTable={initialTable}
          onClose={() => setOpen(false)}
          onChange={(dishId, delta) => {
            const dish = dishes.find((d) => d.id === dishId);
            if (dish) change(dish, delta);
          }}
          onSent={(table, sentTotal) => {
            setCart([]);
            setOpen(false);
            setSent({ table, total: sentTotal });
            window.scrollTo(0, 0);
          }}
        />
      ) : null}
    </>
  );
}
