"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

function translate(message: string): string {
  if (/invalid login credentials/i.test(message)) return "El correo o la contraseña no coinciden.";
  if (/already registered/i.test(message)) return "Ya existe una cuenta con ese correo. Entra con tu contraseña.";
  if (/password should be at least/i.test(message)) return "La contraseña debe tener al menos 8 caracteres.";
  if (/email not confirmed/i.test(message)) return "Primero confirma tu correo con el enlace que te enviamos.";
  if (/rate limit/i.test(message)) return "Hiciste muchos intentos. Espera unos minutos y vuelve a intentar.";
  if (/invalid/i.test(message) && /email/i.test(message)) return "Revisa que el correo esté bien escrito.";
  return "Algo salió mal. Inténtalo otra vez.";
}

export function AuthForm({ mode }: { mode: "entrar" | "registro" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState(false);
  const isSignup = mode === "registro";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (isSignup && password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    setBusy(true);
    const supabase = createClient();
    if (isSignup) {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/panel` },
      });
      setBusy(false);
      if (error) return setError(translate(error.message));
      if (!data.session) return setCheckEmail(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      setBusy(false);
      if (error) return setError(translate(error.message));
    }
    router.replace("/panel");
    router.refresh();
  }

  if (checkEmail) {
    return (
      <div className="space-y-4" role="status">
        <h2 className="text-2xl font-bold">Revisa tu correo</h2>
        <p className="text-lg">
          Te enviamos un enlace a <strong>{email}</strong>. Ábrelo para activar tu cuenta y luego vuelve a entrar.
        </p>
        <Link href="/entrar" className="btn-dark">Ya lo confirmé, quiero entrar</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="label">Correo electrónico</label>
        <input id="email" type="email" className="field" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="password" className="label">Contraseña</label>
        <input
          id="password"
          type="password"
          className="field"
          autoComplete={isSignup ? "new-password" : "current-password"}
          required
          minLength={isSignup ? 8 : undefined}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-describedby={isSignup ? "password-ayuda" : undefined}
        />
        {isSignup ? <p id="password-ayuda" className="mt-1 text-base text-muted">Mínimo 8 caracteres.</p> : null}
      </div>
      {error ? (
        <p role="alert" className="rounded-lg border border-danger bg-red-50 p-4 text-lg text-danger">{error}</p>
      ) : null}
      <button type="submit" className="btn-mango w-full min-h-14 text-lg" disabled={busy}>
        {busy ? "Un momento…" : isSignup ? "Crear mi cuenta" : "Entrar"}
      </button>
      <p className="text-center text-base text-muted">
        {isSignup ? (
          <>¿Ya tienes cuenta? <Link href="/entrar" className="font-bold underline">Entra aquí</Link></>
        ) : (
          <>¿Primera vez? <Link href="/registro" className="font-bold underline">Registra tu restaurante</Link></>
        )}
      </p>
    </form>
  );
}
