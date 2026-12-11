import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Restaurant } from "@/lib/types";

/** Usuario y restaurante del panel. Redirige a /entrar si no hay sesión. */
export const getPanel = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/entrar");
  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("*")
    .eq("owner_id", userId)
    .order("created_at")
    .limit(1)
    .maybeSingle<Restaurant>();
  return { supabase, userId, email: (data.claims.email as string | undefined) ?? "", restaurant };
});

export async function requireRestaurant() {
  const ctx = await getPanel();
  if (!ctx.restaurant) redirect("/panel");
  return { ...ctx, restaurant: ctx.restaurant };
}
