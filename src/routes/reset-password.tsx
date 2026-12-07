import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { GoldButton, Logo } from "@/components/store/brand";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nova senha — Academia WalasBrehm" },
      { name: "description", content: "Defina uma nova senha para a sua conta." },
      { property: "og:title", content: "Nova senha — Academia WalasBrehm" },
      { property: "og:description", content: "Defina uma nova senha para a sua conta." },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { toast.error("O link expirou ou é inválido. Peça um novo link."); return; }
    toast.success("Senha atualizada.");
    void navigate({ to: "/" });
  };
  return (
    <div className="grid min-h-screen place-items-center bg-background px-4">
      <form onSubmit={submit} className="w-full max-w-[400px] space-y-3 rounded-2xl border border-gold-line bg-surface p-6">
        <Logo className="mx-auto mb-3 h-12" />
        <h1 className="font-display text-xl font-bold text-gold-title">Nova senha</h1>
        <input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Nova senha" aria-label="Nova senha"
          className="h-11 w-full rounded-lg border border-foreground/20 bg-field px-3 outline-none focus:border-gold" />
        <GoldButton disabled={busy} className="w-full">Guardar senha</GoldButton>
      </form>
    </div>
  );
}
