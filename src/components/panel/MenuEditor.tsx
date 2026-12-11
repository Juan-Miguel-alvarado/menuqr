"use client";

import Image from "next/image";
import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { createClient } from "@/lib/supabase/client";
import { formatCOP } from "@/lib/format";
import type { Category, Dish } from "@/lib/types";
import { DishDialog } from "./DishDialog";

type Props = { restaurantId: string; initialCategories: Category[]; initialDishes: Dish[] };

const DND_TEXT = {
  screenReaderInstructions: {
    draggable: "Para mover, presiona espacio, usa las flechas y presiona espacio otra vez para soltar.",
  },
};

export function MenuEditor({ restaurantId, initialCategories, initialDishes }: Props) {
  const supabase = createClient();
  const [categories, setCategories] = useState(initialCategories);
  const [dishes, setDishes] = useState(initialDishes);
  const [newCategory, setNewCategory] = useState("");
  const [editing, setEditing] = useState<Dish | { category_id: string } | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function notify(kind: "ok" | "error", text: string) {
    setMessage({ kind, text });
  }

  async function savePositions(table: "categories" | "dishes", ids: string[]) {
    const results = await Promise.all(ids.map((id, position) => supabase.from(table).update({ position }).eq("id", id)));
    if (results.some((r) => r.error)) notify("error", "No se pudo guardar el nuevo orden. Recarga la página.");
    else notify("ok", "Orden guardado.");
  }

  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    const name = newCategory.trim();
    if (!name) return;
    const { data, error } = await supabase
      .from("categories")
      .insert({ restaurant_id: restaurantId, name, position: categories.length })
      .select()
      .single();
    if (error) return notify("error", "No se pudo crear la categoría.");
    setCategories([...categories, data as Category]);
    setNewCategory("");
    notify("ok", `Categoría “${name}” creada.`);
  }

  async function renameCategory(cat: Category) {
    const name = window.prompt("Nuevo nombre de la categoría", cat.name)?.trim();
    if (!name || name === cat.name) return;
    const { error } = await supabase.from("categories").update({ name }).eq("id", cat.id);
    if (error) return notify("error", "No se pudo cambiar el nombre.");
    setCategories(categories.map((c) => (c.id === cat.id ? { ...c, name } : c)));
    notify("ok", "Nombre cambiado.");
  }

  async function deleteCategory(cat: Category) {
    const count = dishes.filter((d) => d.category_id === cat.id).length;
    const warning = count ? ` También se borrarán sus ${count} platos.` : "";
    if (!window.confirm(`¿Borrar la categoría “${cat.name}”?${warning}`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", cat.id);
    if (error) return notify("error", "No se pudo borrar la categoría.");
    setCategories(categories.filter((c) => c.id !== cat.id));
    setDishes(dishes.filter((d) => d.category_id !== cat.id));
    notify("ok", "Categoría borrada.");
  }

  async function toggleAvailable(dish: Dish) {
    const available = !dish.available;
    setDishes(dishes.map((d) => (d.id === dish.id ? { ...d, available } : d)));
    const { error } = await supabase.from("dishes").update({ available }).eq("id", dish.id);
    if (error) {
      setDishes(dishes);
      return notify("error", "No se pudo cambiar. Revisa tu conexión.");
    }
    notify("ok", `“${dish.name}” ahora está ${available ? "disponible" : "agotado"}.`);
  }

  function onCategoryDrag(e: DragEndEvent) {
    if (!e.over || e.active.id === e.over.id) return;
    const from = categories.findIndex((c) => c.id === e.active.id);
    const to = categories.findIndex((c) => c.id === e.over!.id);
    const next = arrayMove(categories, from, to).map((c, position) => ({ ...c, position }));
    setCategories(next);
    savePositions("categories", next.map((c) => c.id));
  }

  function onDishDrag(categoryId: string, e: DragEndEvent) {
    if (!e.over || e.active.id === e.over.id) return;
    const list = dishes.filter((d) => d.category_id === categoryId).sort((a, b) => a.position - b.position);
    const from = list.findIndex((d) => d.id === e.active.id);
    const to = list.findIndex((d) => d.id === e.over!.id);
    const moved = arrayMove(list, from, to).map((d, position) => ({ ...d, position }));
    setDishes([...dishes.filter((d) => d.category_id !== categoryId), ...moved]);
    savePositions("dishes", moved.map((d) => d.id));
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tu menú</h1>
          <p className="mt-1 text-lg text-muted">
            Agrega platos, marca lo que se agotó y ordénalos arrastrando el botón “Mover”.
          </p>
        </div>
      </div>

      <div aria-live="polite" className="min-h-0">
        {message ? (
          <p
            className={`mt-4 rounded-xl border-2 p-3 text-base font-bold ${
              message.kind === "ok" ? "border-ok bg-green-50 text-ok" : "border-danger bg-red-50 text-danger"
            }`}
          >
            {message.text}
          </p>
        ) : null}
      </div>

      <DndContext id="categorias" sensors={sensors} collisionDetection={closestCenter} onDragEnd={onCategoryDrag} accessibility={DND_TEXT}>
        <SortableContext items={categories.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          <div className="mt-8 space-y-8">
            {categories.map((cat) => {
              const list = dishes.filter((d) => d.category_id === cat.id).sort((a, b) => a.position - b.position);
              return (
                <SortableCategory key={cat.id} category={cat} onRename={() => renameCategory(cat)} onDelete={() => deleteCategory(cat)}>
                  {list.length === 0 ? (
                    <p className="px-5 py-4 text-lg text-muted">Todavía no hay platos en esta categoría.</p>
                  ) : (
                    <DndContext id={`platos-${cat.id}`} sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e) => onDishDrag(cat.id, e)} accessibility={DND_TEXT}>
                      <SortableContext items={list.map((d) => d.id)} strategy={verticalListSortingStrategy}>
                        <ul className="divide-y divide-line">
                          {list.map((dish) => (
                            <SortableDish
                              key={dish.id}
                              dish={dish}
                              onEdit={() => setEditing(dish)}
                              onToggle={() => toggleAvailable(dish)}
                            />
                          ))}
                        </ul>
                      </SortableContext>
                    </DndContext>
                  )}
                  <div className="border-t border-line p-4">
                    <button className="btn-primary w-full sm:w-auto" onClick={() => setEditing({ category_id: cat.id })}>
                      Agregar plato en {cat.name}
                    </button>
                  </div>
                </SortableCategory>
              );
            })}
          </div>
        </SortableContext>
      </DndContext>

      <form onSubmit={addCategory} className="card mt-8 p-5">
        <label htmlFor="nueva-categoria" className="label">Nueva categoría</label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="nueva-categoria"
            className="field"
            placeholder="Ej: Bebidas, Postres, Almuerzos"
            value={newCategory}
            maxLength={60}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button className="btn-dark shrink-0" type="submit">Crear categoría</button>
        </div>
      </form>

      {editing ? (
        <DishDialog
          restaurantId={restaurantId}
          categories={categories}
          dish={"id" in editing ? editing : null}
          defaultCategoryId={editing.category_id}
          nextPosition={dishes.filter((d) => d.category_id === editing.category_id).length}
          onClose={() => setEditing(null)}
          onSaved={(saved, text) => {
            setDishes((prev) => (prev.some((d) => d.id === saved.id) ? prev.map((d) => (d.id === saved.id ? saved : d)) : [...prev, saved]));
            setEditing(null);
            notify("ok", text);
          }}
          onDeleted={(id, text) => {
            setDishes((prev) => prev.filter((d) => d.id !== id));
            setEditing(null);
            notify("ok", text);
          }}
        />
      ) : null}
    </div>
  );
}

function SortableCategory({
  category,
  onRename,
  onDelete,
  children,
}: {
  category: Category;
  onRename: () => void;
  onDelete: () => void;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: category.id });
  return (
    <section
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`card overflow-hidden ${isDragging ? "relative z-10 shadow-xl" : ""}`}
      aria-label={`Categoría ${category.name}`}
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-line bg-paper p-4">
        <button
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          className="btn-outline min-h-12 cursor-grab touch-none px-3 active:cursor-grabbing"
          aria-label={`Mover la categoría ${category.name}`}
        >
          Mover
        </button>
        <h2 className="mr-auto text-2xl font-bold">{category.name}</h2>
        <button className="btn-outline min-h-12 px-3" onClick={onRename}>Cambiar nombre</button>
        <button className="btn-danger min-h-12 px-3" onClick={onDelete}>Borrar</button>
      </div>
      {children}
    </section>
  );
}

function SortableDish({ dish, onEdit, onToggle }: { dish: Dish; onEdit: () => void; onToggle: () => void }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: dish.id });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex flex-wrap items-center gap-3 bg-surface p-4 ${isDragging ? "relative z-10 shadow-xl" : ""}`}
    >
      <button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        className="btn-outline min-h-12 cursor-grab touch-none px-3 active:cursor-grabbing"
        aria-label={`Mover ${dish.name}`}
      >
        Mover
      </button>
      {dish.image_url ? (
        <Image src={dish.image_url} alt="" width={56} height={56} className="size-14 shrink-0 rounded-xl object-cover" />
      ) : (
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-line text-xs font-bold text-muted">Sin foto</span>
      )}
      <div className="min-w-0 flex-1 basis-40">
        <p className="text-lg font-bold leading-snug">{dish.name}</p>
        <p className="text-base">
          {formatCOP(dish.price)}
          {!dish.available ? <span className="ml-2 rounded-md bg-ink px-2 py-0.5 text-sm font-bold text-white">Agotado</span> : null}
        </p>
      </div>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
        <button className={`${dish.available ? "btn-outline" : "btn-dark"} px-3`} onClick={onToggle}>
          {dish.available ? "Marcar agotado" : "Marcar disponible"}
        </button>
        <button className="btn-outline px-3" onClick={onEdit}>Editar</button>
      </div>
    </li>
  );
}
