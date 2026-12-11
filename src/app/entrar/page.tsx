import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";

export const metadata: Metadata = { title: "Entrar" };

export default function Page() {
  return (
    <AuthShell title="Entra a tu restaurante" intro="Con el correo y la contraseña que usaste al registrarte.">
      <AuthForm mode="entrar" />
    </AuthShell>
  );
}
