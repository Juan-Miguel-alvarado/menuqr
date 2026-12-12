import { getPanel } from "@/lib/panel";
import { accessibleBrand } from "@/lib/color";
import { PanelShell } from "@/components/panel/PanelNav";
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
      <PanelShell name={restaurant.name} slug={restaurant.slug} email={email}>
        {children}
      </PanelShell>
    </div>
  );
}
