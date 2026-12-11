import { getPanel } from "@/lib/panel";
import { accessibleBrand } from "@/lib/color";
import { PanelNav } from "@/components/panel/PanelNav";
import { Onboarding } from "@/components/panel/Onboarding";

export default async function PanelLayout({ children }: LayoutProps<"/panel">) {
  const { restaurant, email } = await getPanel();
  if (!restaurant) {
    return (
      <main className="mx-auto max-w-xl px-5 py-10">
        <Onboarding email={email} />
      </main>
    );
  }
  return (
    <div style={{ "--brand": accessibleBrand(restaurant.primary_color) } as React.CSSProperties}>
      <PanelNav name={restaurant.name} slug={restaurant.slug} />
      <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
    </div>
  );
}
