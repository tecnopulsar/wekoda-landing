"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ANDROID_PLAY_TESTER_INTEREST } from "@/lib/constants";

const MESSAGE =
  "Quiero entrar como tester de Google Play para bajar el player local y la app de Control local.";

export function PlayStoreTesterForm() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: "Tester Play Store",
          email,
          interes: ANDROID_PLAY_TESTER_INTEREST,
          mensaje: MESSAGE,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "No se pudo enviar.");
      }
      setDone(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "No se pudo enviar.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <p className="flex items-start gap-2 text-sm font-medium text-foreground" role="status">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        Listo. Ese email entra como tester del player y de la app de control cuando se abra la prueba en Play Store.
      </p>
    );
  }

  return (
    <form id="play-tester" onSubmit={onSubmit} className="space-y-3" data-action="join-android-play-tester" data-entity="android-local">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="play-tester-email">
          Email de la cuenta de Google
        </label>
        <Input
          id="play-tester-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          placeholder="tu@gmail.com"
          value={email}
          disabled={pending}
          onChange={(event) => setEmail(event.target.value)}
          className="h-11 bg-white"
        />
        <Button type="submit" className="h-11 shrink-0 rounded-full" disabled={pending}>
          {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
          Quiero ser tester
        </Button>
      </div>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <p className="text-xs text-muted-foreground">
        El email se usa solo para sumarte a la prueba. Con esa cuenta vas a poder bajar el player y la app de control.
      </p>
    </form>
  );
}
