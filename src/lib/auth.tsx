import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

interface AuthCtx { session: Session | null; ready: boolean }
const Ctx = createContext<AuthCtx>({ session: null, ready: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthCtx>({ session: null, ready: false });
  const router = useRouter();
  const queryClient = useQueryClient();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setState({ session, ready: true });
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      router.invalidate();
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
    });
    supabase.auth.getSession().then(({ data: d }) => setState({ session: d.session, ready: true }));
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);

export function useProfile() {
  const { session } = useAuth();
  const [profile, setProfile] = useState<{ name: string; role: string | null } | null>(null);
  useEffect(() => {
    if (!session) { setProfile(null); return; }
    let cancelled = false;
    Promise.all([
      supabase.from("profiles").select("name").eq("user_id", session.user.id).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", session.user.id),
    ]).then(([p, r]) => {
      if (cancelled) return;
      const roles = (r.data ?? []).map((x) => x.role);
      const order = ["administrador", "representante", "agente", "cliente"];
      setProfile({
        name: p.data?.name || session.user.email?.split("@")[0] || "Cliente",
        role: order.find((o) => roles.includes(o as never)) ?? null,
      });
    });
    return () => { cancelled = true; };
  }, [session]);
  return profile;
}

export const ROLE_LABEL: Record<string, string> = {
  cliente: "Cliente", agente: "Agente", representante: "Representante", administrador: "Administrador",
};
