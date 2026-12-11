"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { accessibleBrand } from "@/lib/color";
import { slugDraft, slugify } from "@/lib/format";
import { uploadImage } from "@/lib/image";
import type { Restaurant } from "@/lib/types";

/** "300 123 4567" → "573001234567". Acepta números con o sin 57. */
export function normalizeWhatsapp(text: string): string {
  const digits = text.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("3")) return `57${digits}`;
  return digits.slice(0, 15);
}

export function RestaurantForm({ restaurant }: { restaurant: Restaurant }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: restaurant.name,
    slug: restaurant.slug,
    schedule: restaurant.schedule,
    whatsapp: restaurant.whatsapp,
    primary_color: restaurant.primary_color,
    tables_count: String(restaurant.tables_count),
    logo_url: restaurant.logo_url,
  });
  const [busy, setBusy] = useState<false | "logo" | "guardar">(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });
  const shown = accessibleBrand(form.primary_color);

  async function onLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy("logo");
    try {
      const url = await uploadImage(createClient(), restaurant.id, file, 400);
      setForm((f) => ({ ...f, logo_url: url }));
    } catch {
      setMessage({ kind: "error", text: "No se pudo subir el logo. Usa JPG, PNG o WebP de menos de 5 MB." });
    }
    setBusy(false);
    e.target.value = "";
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const tables = Number(form.tables_count);
    const slug = slugify(form.slug);
    if (form.name.trim().length < 2) return setMessage({ kind: "error", text: "Escribe el nombre del restaurante." });
    if (slug.length < 3) return setMessage({ kind: "error", text: "La dirección web debe tener al menos 3 letras." });
    if (!Number.isInteger(tables) || tables < 1 || tables > 200)
      return setMessage({ kind: "error", text: "El número de mesas debe estar entre 1 y 200." });
    setBusy("guardar");
    const { error } = await createClient()
      .from("restaurants")
      .update({
        name: form.name.trim(),
        slug,
        schedule: form.schedule.trim(),
        whatsapp: normalizeWhatsapp(form.whatsapp),
        primary_color: form.primary_color,
        tables_count: tables,
        logo_url: form.logo_url,
      })
      .eq("id", restaurant.id);
    setBusy(false);
    if (error) {
      return setMessage({
        kind: "error",
        text: error.code === "23505" ? "Esa dirección web ya está en uso. Prueba con otra." : "No se pudo guardar. Revisa los datos.",
      });
    }
    setForm((f) => ({ ...f, slug, whatsapp: normalizeWhatsapp(f.whatsapp) }));
    setMessage({ kind: "ok", text: "Cambios guardados." });
    router.refresh();
  }

  return (
    <form onSubmit={save} className="max-w-2xl space-y-7" noValidate>
      <div>
        <h1 className="text-3xl font-bold">Mi restaurante</h1>
        <p className="mt-1 text-lg text-muted">Estos datos los ven tus clientes en el menú.</p>
      </div>

      <div>
        <label htmlFor="r-nombre" className="label">Nombre</label>
        <input id="r-nombre" className="field" value={form.name} maxLength={80} onChange={set("name")} />
      </div>

      <div>
        <label htmlFor="r-slug" className="label">Dirección de tu menú</label>
        <div className="flex items-center gap-2">
          <span className="shrink-0 text-base text-muted">/r/</span>
          <input id="r-slug" className="field" value={form.slug} onChange={(e) => setForm({ ...form, slug: slugDraft(e.target.value) })} aria-describedby="r-slug-ayuda" />
        </div>
        <p id="r-slug-ayuda" className="mt-1 text-base text-muted">Ojo: si la cambias, los QR que ya imprimiste dejan de funcionar.</p>
      </div>

      <fieldset>
        <legend className="label">Logo <span className="font-normal text-muted">(opcional)</span></legend>
        <div className="flex flex-wrap items-center gap-4">
          {form.logo_url ? (
            <Image src={form.logo_url} alt="Logo actual" width={80} height={80} className="size-20 rounded-2xl object-cover" />
          ) : (
            <span className="flex size-20 items-center justify-center rounded-2xl bg-line text-sm font-bold text-muted">Sin logo</span>
          )}
          <label className="btn-outline cursor-pointer">
            {busy === "logo" ? "Subiendo…" : form.logo_url ? "Cambiar logo" : "Subir logo"}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onLogo} disabled={!!busy} />
          </label>
          {form.logo_url ? (
            <button type="button" className="btn min-h-12 underline" onClick={() => setForm({ ...form, logo_url: null })}>Quitar logo</button>
          ) : null}
        </div>
      </fieldset>

      <div>
        <label htmlFor="r-color" className="label">Color de tu marca</label>
        <div className="flex flex-wrap items-center gap-4">
          <input id="r-color" type="color" className="h-12 w-20 cursor-pointer rounded-xl border-2 border-edge bg-surface" value={form.primary_color} onChange={set("primary_color")} />
          <span className="inline-flex min-h-12 items-center rounded-xl px-5 font-bold text-white" style={{ background: shown }}>
            Así se ven tus botones
          </span>
        </div>
        {shown.toLowerCase() !== form.primary_color.toLowerCase() ? (
          <p className="mt-2 text-base text-muted">Oscurecimos un poco tu color para que el texto se lea bien.</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="r-horario" className="label">Horario</label>
        <input id="r-horario" className="field" value={form.schedule} maxLength={120} onChange={set("schedule")} placeholder="Ej: Lunes a sábado, 11 a. m. a 4 p. m." />
      </div>

      <div>
        <label htmlFor="r-whatsapp" className="label">
          WhatsApp <span className="font-normal text-muted">(opcional)</span>
        </label>
        <input id="r-whatsapp" className="field max-w-72" inputMode="tel" value={form.whatsapp} onChange={set("whatsapp")} placeholder="300 123 4567" aria-describedby="r-wa-ayuda" />
        <p id="r-wa-ayuda" className="mt-1 text-base text-muted">Si lo pones, tus clientes verán el botón “Pedir por WhatsApp”.</p>
      </div>

      <div>
        <label htmlFor="r-mesas" className="label">Número de mesas</label>
        <input id="r-mesas" className="field max-w-32" inputMode="numeric" value={form.tables_count} onChange={(e) => setForm({ ...form, tables_count: e.target.value.replace(/\D/g, "").slice(0, 3) })} />
      </div>

      <div aria-live="polite">
        {message ? (
          <p className={`rounded-xl border-2 p-4 text-lg font-bold ${message.kind === "ok" ? "border-ok bg-green-50 text-ok" : "border-danger bg-red-50 text-danger"}`}>
            {message.text}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn-primary min-h-14 w-full text-lg sm:w-auto" disabled={!!busy}>
        {busy === "guardar" ? "Guardando…" : "Guardar cambios"}
      </button>
    </form>
  );
}
