"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { slugDraft, slugify } from "@/lib/format";

export function Onboarding({ email }: { email: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [tables, setTables] = useState("10");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const finalSlug = slugTouched ? slug : slugify(name);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const n = Number(tables);
    if (name.trim().length < 2) return setError("Escribe el nombre del restaurante.");
    const cleanSlug = slugify(finalSlug);
    if (cleanSlug.length < 3) return setError("La dirección web debe tener al menos 3 letras.");
    if (!Number.isInteger(n) || n < 1 || n > 200) return setError("El número de mesas debe estar entre 1 y 200.");
    setBusy(true);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    const { data: created, error } = await supabase
      .from("restaurants")
      .insert({ owner_id: userData.user?.id, name: name.trim(), slug: cleanSlug, tables_count: n })
      .select("id")
      .single();
    if (error) {
      setBusy(false);
      return setError(error.code === "23505" ? "Esa dirección web ya está en uso. Prueba con otra." : "No pudimos crear el restaurante. Inténtalo otra vez.");
    }
    // Una categoría inicial para empezar más rápido.
    await supabase.from("categories").insert({ restaurant_id: created.id, name: "Platos", position: 0 });
    router.replace("/panel/menu");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      <div>
        <p className="text-base text-muted">{email}</p>
        <h1 className="mt-1 text-3xl font-bold">Cuéntanos de tu restaurante</h1>
        <p className="mt-2 text-lg text-muted">Luego agregas tus platos e imprimes los códigos QR.</p>
      </div>
      <div>
        <label htmlFor="nombre" className="label">Nombre del restaurante</label>
        <input id="nombre" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Donde Mari" maxLength={80} />
      </div>
      <div>
        <label htmlFor="slug" className="label">Dirección de tu menú</label>
        <div className="flex items-center gap-2">
          <span className="shrink-0 text-base text-muted">menuqr…/r/</span>
          <input
            id="slug"
            className="field"
            value={finalSlug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(slugDraft(e.target.value));
            }}
            aria-describedby="slug-ayuda"
          />
        </div>
        <p id="slug-ayuda" className="mt-1 text-base text-muted">Solo letras, números y guiones. Se llena solo con el nombre.</p>
      </div>
      <div>
        <label htmlFor="mesas" className="label">¿Cuántas mesas tienes?</label>
        <input id="mesas" className="field max-w-32" inputMode="numeric" value={tables} onChange={(e) => setTables(e.target.value.replace(/\D/g, "").slice(0, 3))} />
      </div>
      {error ? <p role="alert" className="rounded-xl border-2 border-danger bg-red-50 p-4 text-lg text-danger">{error}</p> : null}
      <button className="btn-dark min-h-14 w-full text-lg" disabled={busy}>{busy ? "Creando…" : "Crear mi restaurante"}</button>
    </form>
  );
}
