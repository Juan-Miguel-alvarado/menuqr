import type { Metadata } from "next";
import { requireRestaurant } from "@/lib/panel";
import { RestaurantForm } from "@/components/panel/RestaurantForm";

export const metadata: Metadata = { title: "Mi restaurante" };

export default async function Page() {
  const { restaurant } = await requireRestaurant();
  return <RestaurantForm restaurant={restaurant} />;
}
