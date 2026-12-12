/**
 * Flujos críticos contra el proyecto Supabase real (usa la semilla).
 * Necesita NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const DEMO_REST = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const OTHER_REST = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";

const client = () => createClient(url!, key!, { auth: { persistSession: false, autoRefreshToken: false } });

async function signedIn(email: string, password: string) {
  const c = client();
  const { error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return c;
}

describe.skipIf(!url || !key)("Supabase: flujos críticos y RLS", () => {
  let anon: SupabaseClient;
  let demo: SupabaseClient;
  let other: SupabaseClient;
  const createdOrders: string[] = [];

  beforeAll(async () => {
    anon = client();
    demo = await signedIn("demo@menuqr.app", "SaborCosteno2026");
    other = await signedIn("prueba@menuqr.app", "PruebaRLS2026");
  });

  afterAll(async () => {
    if (createdOrders.length) await demo.from("orders").delete().in("id", createdOrders);
  });

  async function availableDish() {
    const { data } = await anon.from("dishes").select("id, price, name").eq("restaurant_id", DEMO_REST).eq("available", true).limit(1).single();
    return data!;
  }

  describe("crear plato", () => {
    it("el dueño crea, edita y borra un plato de su menú", async () => {
      const { data: cat } = await demo.from("categories").select("id").eq("restaurant_id", DEMO_REST).limit(1).single();
      const { data: dish, error } = await demo
        .from("dishes")
        .insert({ restaurant_id: DEMO_REST, category_id: cat!.id, name: "Test: Bollo limpio", price: 3000 })
        .select()
        .single();
      expect(error).toBeNull();
      expect(dish!.available).toBe(true);

      const { data: seen } = await anon.from("dishes").select("name").eq("id", dish!.id).single();
      expect(seen!.name).toBe("Test: Bollo limpio");

      const { error: upd } = await demo.from("dishes").update({ available: false }).eq("id", dish!.id);
      expect(upd).toBeNull();
      const { error: del } = await demo.from("dishes").delete().eq("id", dish!.id);
      expect(del).toBeNull();
    });

    it("un visitante sin cuenta no puede crear platos", async () => {
      const { data: cat } = await anon.from("categories").select("id").eq("restaurant_id", DEMO_REST).limit(1).single();
      const { error } = await anon.from("dishes").insert({ restaurant_id: DEMO_REST, category_id: cat!.id, name: "Hack", price: 1 });
      expect(error).not.toBeNull();
    });
  });

  describe("enviar pedido", () => {
    it("un cliente sin cuenta envía un pedido y el total sale de los precios reales", async () => {
      const dish = await availableDish();
      const { data: res, error } = await anon.rpc("place_order", {
        p_slug: "fogon-de-la-abuela",
        p_table: 3,
        p_items: [{ dish_id: dish.id, quantity: 2, price: 1 }],
        p_note: "Test",
      });
      expect(error).toBeNull();
      const id = res.id as string;
      createdOrders.push(id);
      expect(res.total).toBe(dish.price * 2);

      // La misma mesa no puede mandar otro pedido enseguida (anti-abuso)
      const again = await anon.rpc("place_order", { p_slug: "fogon-de-la-abuela", p_table: 3, p_items: [{ dish_id: dish.id, quantity: 1 }] });
      expect(again.error?.code).toBe("P0001");

      const { data: order } = await demo.from("orders").select("*, order_items(*)").eq("id", id).single();
      expect(order!.table_number).toBe(3);
      expect(order!.status).toBe("nuevo");
      expect(order!.total).toBe(dish.price * 2);
      expect(order!.order_items).toHaveLength(1);
    });

    it("rechaza platos agotados, mesas que no existen y pedidos vacíos", async () => {
      const { data: soldOut } = await anon.from("dishes").select("id").eq("restaurant_id", DEMO_REST).eq("available", false).limit(1).single();
      const dish = await availableDish();
      const tries = [
        { p_slug: "fogon-de-la-abuela", p_table: 1, p_items: [{ dish_id: soldOut!.id, quantity: 1 }] },
        { p_slug: "fogon-de-la-abuela", p_table: 999, p_items: [{ dish_id: dish.id, quantity: 1 }] },
        { p_slug: "fogon-de-la-abuela", p_table: 1, p_items: [] },
        { p_slug: "la-otra-mesa", p_table: 1, p_items: [{ dish_id: dish.id, quantity: 1 }] },
        { p_slug: "fogon-de-la-abuela", p_table: 1, p_items: [{ dish_id: "no-es-uuid", quantity: 1 }] },
      ];
      for (const args of tries) {
        const { error } = await anon.rpc("place_order", args);
        expect(error?.code, JSON.stringify(args)).toBe("P0001");
      }
    });

    it("un visitante no puede leer ni insertar pedidos directamente", async () => {
      const { data } = await anon.from("orders").select("id");
      expect(data).toEqual([]);
      const { error: ownerCol } = await anon.from("restaurants").select("owner_id").limit(1);
      expect(ownerCol).not.toBeNull();
      const { error } = await anon.from("orders").insert({ restaurant_id: DEMO_REST, table_number: 1 });
      expect(error).not.toBeNull();
    });
  });

  describe("RLS entre restaurantes", () => {
    it("otro dueño no ve los pedidos de Fogón de la Abuela", async () => {
      const dish = await availableDish();
      const { data: res } = await anon.rpc("place_order", { p_slug: "fogon-de-la-abuela", p_table: 2, p_items: [{ dish_id: dish.id, quantity: 1 }] });
      const id = res.id as string;
      createdOrders.push(id);
      // El dueño solo cambia el estado, no el total
      const { error: totalEdit } = await demo.from("orders").update({ total: 1 }).eq("id", id);
      expect(totalEdit).not.toBeNull();
      const { data: mine } = await demo.from("orders").select("id").eq("id", id);
      const { data: theirs } = await other.from("orders").select("id").eq("id", id);
      const { data: items } = await other.from("order_items").select("id").eq("order_id", id);
      expect(mine).toHaveLength(1);
      expect(theirs).toEqual([]);
      expect(items).toEqual([]);
    });

    it("otro dueño no puede cambiar el estado de un pedido ajeno", async () => {
      const id = createdOrders[0];
      const { data } = await other.from("orders").update({ status: "entregado" }).eq("id", id).select();
      expect(data).toEqual([]);
      const { data: still } = await demo.from("orders").select("status").eq("id", id).single();
      expect(still!.status).toBe("nuevo");
    });

    it("otro dueño no puede editar, borrar ni crear platos en un restaurante ajeno", async () => {
      const dish = await availableDish();
      const { data: upd } = await other.from("dishes").update({ price: 1 }).eq("id", dish.id).select();
      expect(upd).toEqual([]);
      const { data: del } = await other.from("dishes").delete().eq("id", dish.id).select();
      expect(del).toEqual([]);
      const { data: cat } = await anon.from("categories").select("id").eq("restaurant_id", DEMO_REST).limit(1).single();
      const { error } = await other.from("dishes").insert({ restaurant_id: DEMO_REST, category_id: cat!.id, name: "Hack", price: 1 });
      expect(error).not.toBeNull();
      // Ni meter un plato propio en una categoría ajena
      const { error: crossCat } = await other.from("dishes").insert({ restaurant_id: OTHER_REST, category_id: cat!.id, name: "Hack", price: 1 });
      expect(crossCat).not.toBeNull();
      const { data: after } = await anon.from("dishes").select("price").eq("id", dish.id).single();
      expect(after!.price).toBe(dish.price);
    });

    it("otro dueño no puede editar los datos de un restaurante ajeno ni quitárselo", async () => {
      const { data } = await other.from("restaurants").update({ name: "Hackeado" }).eq("id", DEMO_REST).select();
      expect(data).toEqual([]);
      const { data: own } = await other.from("restaurants").update({ owner_id: "11111111-1111-4111-8111-111111111111" }).eq("id", OTHER_REST).select();
      expect(own).toBeNull();
    });

    it("otro dueño no puede subir fotos a la carpeta de otro restaurante", async () => {
      const png = new Blob([new Uint8Array([137, 80, 78, 71])], { type: "image/png" });
      const { error } = await other.storage.from("media").upload(`${DEMO_REST}/hack.png`, png, { contentType: "image/png" });
      expect(error).not.toBeNull();
    });
  });
});
