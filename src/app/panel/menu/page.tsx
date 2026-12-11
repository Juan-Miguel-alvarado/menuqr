import type { Metadata } from "next";
import { requireRestaurant } from "@/lib/panel";
import type { Category, Dish } from "@/lib/types";
import { MenuEditor } from "@/components/panel/MenuEditor";

export const metadata: Metadata = { title: "Menú" };

export default async function Page() {
  const { supabase, restaurant } = await requireRestaurant();
  const [{ data: categories }, { data: dishes }] = await Promise.all([
    supabase.from("categories").select("*").eq("restaurant_id", restaurant.id).order("position"),
    supabase.from("dishes").select("*").eq("restaurant_id", restaurant.id).order("position"),
  ]);
  return (
    <MenuEditor
      restaurantId={restaurant.id}
      initialCategories={(categories ?? []) as Category[]}
      initialDishes={(dishes ?? []) as Dish[]}
    />
  );
}
