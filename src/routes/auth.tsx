import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/lib/auth";
import { GoldButton, Logo } from "@/components/store/brand";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar — Academia WalasBrehm" },
      { name: "description", content: "Entre ou crie a sua conta de cliente na Academia WalasBrehm." },
      { property: "og:title", content: "Entrar — Academia WalasBrehm" },
      { property: "og:description", content: "Entre ou crie a sua conta de cliente na Academia WalasBrehm." },
    ],
  }),
  component: AuthPage,
});

type Mode = "entrar" | "criar" | "recuperar";

export const fieldCls = "h-11 w-full rounded-lg border border-foreground/20 bg-field px-3 text-[15px] outline-none focus:border-gold";

function AuthPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("entrar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => { if (session) navigate({ to: "/", replace: true }); }, [session, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setNotice(null);
    try {
      if (mode === "entrar") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error(error.message.includes("Invalid") ? "E-mail ou senha incorretos." : error.message.includes("confirmed") ? "Confirme o seu e-mail antes de entrar." : error.message);
      } else if (mode === "criar") {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { name } } });
        if (error) throw new Error(error.message.includes("registered") ? "Já existe uma conta com este e-mail." : error.message);
        setNotice("Conta criada! Enviámos um link de confirmação para o seu e-mail.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setNotice("Se existir uma conta com este e-mail, receberá um link para redefinir a senha.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Não foi possível continuar.");
    } finally { setBusy(false); }
  };

  const social = async (provider: "google" | "lovable") => {
    const r = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (r.error) toast.error("Não foi possível entrar. Tente novamente.");
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(ellipse_at_top,oklch(0.3_0.06_75/0.5),transparent_60%),var(--background)] px-4 py-10">
      <div className="w-full max-w-[400px] rounded-2xl border border-gold-line bg-surface p-6">
        <Link to="/" className="mx-auto mb-5 block w-fit"><Logo className="h-12" /></Link>
        {mode !== "recuperar" && (
          <div className="mb-5 flex rounded-full bg-surface-2 p-1">
            {(["entrar", "criar"] as const).map((m) => (
              <button key={m} onClick={() => { setMode(m); setNotice(null); }}
                className={cn("flex-1 rounded-full py-2 text-sm font-semibold", mode === m ? "bg-gold-gradient text-primary-foreground" : "")}>
                {m === "entrar" ? "Entrar" : "Criar conta"}
              </button>
            ))}
          </div>
        )}
        {mode === "recuperar" && <h1 className="mb-1 font-display text-xl font-bold text-gold-title">Recuperar senha</h1>}
        {notice ? (
          <div className="rounded-lg border border-gold-line bg-surface-2 p-4 text-sm">{notice}
            <button onClick={() => { setNotice(null); setMode("entrar"); }} className="mt-3 block font-semibold text-gold">Voltar a entrar</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            {mode === "criar" && <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome completo" aria-label="Nome completo" className={fieldCls} />}
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" aria-label="E-mail" className={fieldCls} />
            {mode !== "recuperar" && <input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" aria-label="Senha" className={fieldCls} />}
            {mode === "entrar" && <button type="button" onClick={() => setMode("recuperar")} className="text-sm text-gold">Esqueceu a senha?</button>}
            <GoldButton type="submit" disabled={busy} className="w-full">
              {busy && <Loader2 className="size-4 animate-spin" />}
              {mode === "entrar" ? "Entrar" : mode === "criar" ? "Criar conta" : "Enviar link"}
            </GoldButton>
            {mode === "recuperar" && <button type="button" onClick={() => setMode("entrar")} className="w-full text-sm text-muted-foreground">Voltar</button>}
          </form>
        )}
        {mode !== "recuperar" && !notice && (
          <>
            <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-foreground/15" />ou<span className="h-px flex-1 bg-foreground/15" /></div>
            <div className="space-y-2">
              <button onClick={() => social("google")} className="h-11 w-full rounded-full border border-foreground/30 text-sm font-semibold hover:bg-foreground/5">Continuar com Google</button>
              <button onClick={() => social("lovable")} className="h-11 w-full rounded-full border border-foreground/30 text-sm font-semibold hover:bg-foreground/5">Continuar com Lovable</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
