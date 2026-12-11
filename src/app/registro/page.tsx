import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";

export const metadata: Metadata = { title: "Registrar mi restaurante" };

export default function Page() {
  return (
    <AuthShell title="Registra tu restaurante" intro="Es gratis. En pocos minutos tendrás tu menú con código QR.">
      <AuthForm mode="registro" />
    </AuthShell>
  );
}
