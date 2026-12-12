import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

export type RegisteredAccount = {
  userId: string;
  email: string;
  name: string | null;
  roles: AppRole[];
  emailConfirmedAt: string | null;
  accountStatus: string | null;
};

async function requireAdministrator(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.rpc("has_role", {
    _role: "administrador",
    _user_id: userId,
  });

  if (error) throw new Error(`Não foi possível verificar a permissão: ${error.message}`);
  if (!data) throw new Error("Acesso permitido apenas a administradores.");
}

export const findRegisteredAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ email: z.string().trim().email().max(254) }))
  .handler(async ({ data, context }): Promise<RegisteredAccount | null> => {
    await requireAdministrator(context.supabase, context.userId);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.toLowerCase();
    const pageSize = 1000;
    let page = 1;
    let account: Awaited<ReturnType<typeof supabaseAdmin.auth.admin.getUserById>>["data"]["user"] =
      null;

    while (!account) {
      const { data: result, error } = await supabaseAdmin.auth.admin.listUsers({
        page,
        perPage: pageSize,
      });
      if (error) throw new Error(`Não foi possível pesquisar contas: ${error.message}`);

      account = result.users.find((user) => user.email?.toLowerCase() === email) ?? null;
      if (account || result.users.length < pageSize) break;
      page += 1;
    }

    if (!account) return null;

    const [profileResult, rolesResult] = await Promise.all([
      supabaseAdmin
        .from("profiles")
        .select("name,account_status")
        .eq("user_id", account.id)
        .maybeSingle(),
      supabaseAdmin.from("user_roles").select("role").eq("user_id", account.id),
    ]);

    if (profileResult.error)
      throw new Error(`Não foi possível carregar o perfil: ${profileResult.error.message}`);
    if (rolesResult.error)
      throw new Error(`Não foi possível carregar os papéis: ${rolesResult.error.message}`);

    const metadataName = account.user_metadata["name"];

    return {
      userId: account.id,
      email: account.email ?? email,
      name:
        profileResult.data?.name?.trim() ||
        (typeof metadataName === "string" ? metadataName.trim() || null : null),
      roles: rolesResult.data.map(({ role }) => role),
      emailConfirmedAt: account.email_confirmed_at ?? null,
      accountStatus: profileResult.data?.account_status ?? null,
    };
  });

export const assignAgentRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ targetUserId: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    await requireAdministrator(context.supabase, context.userId);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: accountResult, error: accountError } = await supabaseAdmin.auth.admin.getUserById(
      data.targetUserId,
    );
    if (accountError)
      throw new Error(`Não foi possível confirmar a conta: ${accountError.message}`);
    if (!accountResult.user) throw new Error("A conta selecionada não existe.");

    const { data: roles, error: rolesError } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", data.targetUserId);
    if (rolesError)
      throw new Error(`Não foi possível verificar os papéis atuais: ${rolesError.message}`);
    if (roles.some(({ role }) => role === "agente")) return;

    const { error } = await context.supabase.rpc("admin_set_user_role", {
      _role: "agente",
      _target_user: data.targetUserId,
    });
    if (error) throw new Error(`Não foi possível atribuir o papel de agente: ${error.message}`);
  });
