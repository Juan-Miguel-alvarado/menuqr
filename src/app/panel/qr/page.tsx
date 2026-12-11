import type { Metadata } from "next";
import { requireRestaurant } from "@/lib/panel";
import { accessibleBrand } from "@/lib/color";
import { QrSheet } from "@/components/panel/QrSheet";

export const metadata: Metadata = { title: "Códigos QR" };

export default async function Page() {
  const { restaurant } = await requireRestaurant();
  return (
    <QrSheet
      name={restaurant.name}
      slug={restaurant.slug}
      tablesCount={restaurant.tables_count}
      brand={accessibleBrand(restaurant.primary_color)}
    />
  );
}
