import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2, User } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ROLE_LABEL, useAuth, useProfile } from "@/lib/auth";
import { PROVINCES } from "@/lib/catalog";
import { StoreShell, type NavKey } from "@/components/store/shell";
import { GoldButton } from "@/components/store/brand";

export const Route = createFileRoute("/_authenticated/perfil")({
  head: () => ({
    meta: [
      { title: "Perfil — Academia WalasBrehm" },
      { name: "description", content: "Os seus dados de contacto e entrega." },
      { property: "og:title", content: "Perfil — Academia WalasBrehm" },
      { property: "og:description", content: "Os seus dados de contacto e entrega." },
    ],
  }),
  component: ProfilePage,
});

const FIELDS = [
  { k: "name", label: "Nome completo", required: true },
  { k: "phone", label: "Telefone principal" },
  { k: "unitel_phone", label: "Número Unitel" },
  { k: "africell_phone", label: "Número Africell" },
  { k: "whatsapp_phone", label: "WhatsApp" },
  { k: "municipality", label: "Município" },
  { k: "neighborhood", label: "Bairro" },
  { k: "address", label: "Endereço" },
] as const;

type Form = Record<(typeof FIELDS)[number]["k"] | "province", string>;
const STATUS: Record<string, string> = { active: "Ativa", pending: "Pendente", suspended: "Suspensa" };
const inputCls = "h-11 w-full rounded-lg border border-foreground/20 bg-field px-3 text-[15px] outline-none focus:border-gold";

function ProfilePage() {
  const { session } = useAuth();
  const roleInfo = useProfile();
  const navigate = useNavigate();
  const [form, setForm] = useState<Form | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!session) return;
    supabase.from("profiles").select("*").eq("user_id", session.user.id).maybeSingle().then(({ data, error: e }) => {
      if (e || !data) { setError(true); return; }
      setStatus(data.account_status);
      setForm({
        name: data.name, phone: data.phone ?? "", unitel_phone: data.unitel_phone ?? "", africell_phone: data.africell_phone ?? "",
        whatsapp_phone: data.whatsapp_phone ?? "", province: data.province ?? "", municipality: data.municipality ?? "",
        neighborhood: data.neighborhood ?? "", address: data.address ?? "",
      });
    });
  }, [session]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !session) return;
    setSaving(true);
    const n = (v: string) => v.trim() || null;
    const clean = {
      name: form.name.trim(), phone: n(form.phone), unitel_phone: n(form.unitel_phone), africell_phone: n(form.africell_phone),
      whatsapp_phone: n(form.whatsapp_phone), province: n(form.province), municipality: n(form.municipality),
      neighborhood: n(form.neighborhood), address: n(form.address),
    };
    const { error: e2 } = await supabase.from("profiles").update(clean).eq("user_id", session.user.id);
    setSaving(false);
    if (e2) { toast.error("Não foi possível guardar. Tente novamente."); return; }
    toast.success("Perfil atualizado.");
  };

  const onNav = (_k: NavKey) => { void navigate({ to: "/" }); };

  return (
    <StoreShell active="perfil" onNav={onNav}>
      <div className="mx-auto max-w-2xl p-4 lg:p-8">
        <h1 className="mb-1 flex items-center gap-2 font-display text-2xl font-bold"><User className="size-6 text-gold" /> Meu <span className="text-gold-title">Perfil</span></h1>
        <p className="mb-5 text-sm text-muted-foreground">{session?.user.email} · {roleInfo?.role ? ROLE_LABEL[roleInfo.role] : "Cliente"}{status && ` · Conta ${STATUS[status] ?? status}`}</p>
        {error ? (
          <p className="rounded-xl border border-alert/50 bg-surface p-4 text-sm">Não foi possível carregar o seu perfil. Atualize a página para tentar de novo.</p>
        ) : !form ? (
          <div className="grid h-40 place-items-center"><Loader2 className="size-6 animate-spin text-gold" /></div>
        ) : (
          <form onSubmit={save} className="grid gap-3 rounded-xl border border-gold-line bg-surface p-4 sm:grid-cols-2">
            {FIELDS.slice(0, 5).map((f) => (
              <label key={f.k} className={f.k === "name" ? "sm:col-span-2" : ""}>
                <span className="mb-1 block text-sm text-muted-foreground">{f.label}</span>
                <input required={"required" in f} type={f.k === "name" ? "text" : "tel"} inputMode={f.k === "name" ? "text" : "numeric"}
                  value={form[f.k]} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} className={inputCls} />
              </label>
            ))}
            <label>
              <span className="mb-1 block text-sm text-muted-foreground">Província</span>
              <select value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value })} className={inputCls}>
                <option value="">Selecione…</option>
                {PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
            {FIELDS.slice(5).map((f) => (
              <label key={f.k} className={f.k === "address" ? "sm:col-span-2" : ""}>
                <span className="mb-1 block text-sm text-muted-foreground">{f.label}</span>
                <input value={form[f.k]} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} className={inputCls} />
              </label>
            ))}
            <GoldButton disabled={saving} className="sm:col-span-2 sm:justify-self-end">{saving && <Loader2 className="size-4 animate-spin" />} Guardar alterações</GoldButton>
          </form>
        )}
      </div>
    </StoreShell>
  );
}
