"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatCOP, parseCOP } from "@/lib/format";
import { uploadImage } from "@/lib/image";
import type { Category, Dish } from "@/lib/types";

type Props = {
  restaurantId: string;
  categories: Category[];
  dish: Dish | null;
  defaultCategoryId: string;
  nextPosition: number;
  onClose: () => void;
  onSaved: (dish: Dish, message: string) => void;
  onDeleted: (id: string, message: string) => void;
};

export function DishDialog({ restaurantId, categories, dish, defaultCategoryId, nextPosition, onClose, onSaved, onDeleted }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(dish?.name ?? "");
  const [description, setDescription] = useState(dish?.description ?? "");
  const [price, setPrice] = useState(dish ? formatCOP(dish.price).slice(1) : "");
  const [categoryId, setCategoryId] = useState(dish?.category_id ?? defaultCategoryId);
  const [available, setAvailable] = useState(dish?.available ?? true);
  const [imageUrl, setImageUrl] = useState<string | null>(dish?.image_url ?? null);
  const [busy, setBusy] = useState<false | "foto" | "guardar" | "borrar">(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  async function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy("foto");
    setError(null);
    try {
      setImageUrl(await uploadImage(createClient(), restaurantId, file));
    } catch {
      setError("No se pudo subir la foto. Usa una imagen JPG, PNG o WebP de menos de 5 MB.");
    }
    setBusy(false);
    e.target.value = "";
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const value = parseCOP(price);
    if (!name.trim()) return setError("Escribe el nombre del plato.");
    if (value === null) return setError("Escribe el precio en pesos. Ej: 12.000");
    setBusy("guardar");
    setError(null);
    const supabase = createClient();
    const fields = {
      name: name.trim(),
      description: description.trim(),
      price: value,
      category_id: categoryId,
      available,
      image_url: imageUrl,
    };
    const query = dish
      ? supabase.from("dishes").update(fields).eq("id", dish.id).select().single()
      : supabase.from("dishes").insert({ ...fields, restaurant_id: restaurantId, position: nextPosition }).select().single();
    const { data, error: dbError } = await query;
    setBusy(false);
    if (dbError) return setError("No se pudo guardar. Revisa los datos e inténtalo otra vez.");
    onSaved(data as Dish, dish ? `“${fields.name}” actualizado.` : `“${fields.name}” agregado al menú.`);
  }

  async function remove() {
    if (!dish || !window.confirm(`¿Borrar “${dish.name}” del menú? Esto no se puede deshacer.`)) return;
    setBusy("borrar");
    const { error: dbError } = await createClient().from("dishes").delete().eq("id", dish.id);
    setBusy(false);
    if (dbError) return setError("No se pudo borrar el plato.");
    onDeleted(dish.id, `“${dish.name}” borrado.`);
  }

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="plato-titulo"
      className="m-0 mt-auto max-h-[94dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-surface p-0 text-ink backdrop:bg-black/50 sm:m-auto sm:max-w-xl sm:rounded-3xl"
    >
      <form onSubmit={save} className="space-y-5 p-5 sm:p-7" noValidate>
        <div className="flex items-center justify-between gap-4">
          <h2 id="plato-titulo" className="text-2xl font-bold">{dish ? "Editar plato" : "Nuevo plato"}</h2>
          <button type="button" className="btn-outline" onClick={onClose}>Cerrar</button>
        </div>

        <div>
          <label htmlFor="plato-nombre" className="label">Nombre</label>
          <input id="plato-nombre" className="field" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="Ej: Bandeja paisa" />
        </div>

        <div>
          <label htmlFor="plato-precio" className="label">Precio en pesos</label>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold" aria-hidden="true">$</span>
            <input
              id="plato-precio"
              className="field max-w-48"
              inputMode="numeric"
              value={price}
              onChange={(e) => {
                const n = parseCOP(e.target.value);
                setPrice(n === null ? "" : formatCOP(n).slice(1));
              }}
              placeholder="12.000"
            />
          </div>
        </div>

        <div>
          <label htmlFor="plato-descripcion" className="label">
            Descripción <span className="font-normal text-muted">(opcional)</span>
          </label>
          <textarea
            id="plato-descripcion"
            className="field min-h-24"
            maxLength={300}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="¿Qué trae? Ej: con arroz, patacón y ensalada"
          />
        </div>

        <div>
          <label htmlFor="plato-categoria" className="label">Categoría</label>
          <select id="plato-categoria" className="field" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="label">Foto <span className="font-normal text-muted">(opcional)</span></legend>
          <div className="flex flex-wrap items-center gap-4">
            {imageUrl ? (
              <Image src={imageUrl} alt="Foto actual del plato" width={96} height={96} className="size-24 rounded-xl object-cover" />
            ) : (
              <span className="flex size-24 items-center justify-center rounded-xl bg-line text-sm font-bold text-muted">Sin foto</span>
            )}
            <div className="flex flex-col gap-2">
              <label className="btn-outline cursor-pointer">
                {busy === "foto" ? "Subiendo…" : imageUrl ? "Cambiar foto" : "Subir foto"}
                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onPhoto} disabled={!!busy} />
              </label>
              {imageUrl ? (
                <button type="button" className="btn min-h-12 underline" onClick={() => setImageUrl(null)}>Quitar foto</button>
              ) : null}
            </div>
          </div>
        </fieldset>

        <label className="flex min-h-12 cursor-pointer items-center gap-3 text-lg font-bold">
          <input type="checkbox" className="size-6 accent-[var(--brand)]" checked={available} onChange={(e) => setAvailable(e.target.checked)} />
          Disponible hoy
        </label>

        {error ? <p role="alert" className="rounded-xl border-2 border-danger bg-red-50 p-4 text-lg text-danger">{error}</p> : null}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row-reverse sm:justify-between">
          <button type="submit" className="btn-primary min-h-14 text-lg" disabled={!!busy}>
            {busy === "guardar" ? "Guardando…" : dish ? "Guardar cambios" : "Agregar plato"}
          </button>
          {dish ? (
            <button type="button" className="btn-danger" onClick={remove} disabled={!!busy}>
              {busy === "borrar" ? "Borrando…" : "Borrar plato"}
            </button>
          ) : null}
        </div>
      </form>
    </dialog>
  );
}
