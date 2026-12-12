import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Archive,
  CheckCircle2,
  Inbox,
  LoaderCircle,
  LogOut,
  Mail,
  Package,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  UsersRound,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  assignAgentRole,
  findRegisteredAccount,
  type RegisteredAccount,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Utilizadores — Administração WalasBrehm" },
      { name: "description", content: "Gestão de acesso de agentes da Academia WalasBrehm." },
    ],
  }),
  beforeLoad: async () => {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError) throw userError;
    if (!userData.user) throw redirect({ to: "/auth" });

    const { data: isAdministrator, error: roleError } = await supabase.rpc("has_role", {
      _role: "administrador",
      _user_id: userData.user.id,
    });
    if (roleError) throw roleError;
    if (!isAdministrator) throw redirect({ to: "/" });
  },
  component: AdminPage,
});

const ADMIN_NAV = [
  { label: "Utilizadores", Icon: UsersRound, active: true },
  { label: "Atendimentos", Icon: Inbox },
  { label: "Produtos", Icon: Package },
  { label: "Pedidos", Icon: ShoppingBag },
  { label: "Arquivo", Icon: Archive },
  { label: "Configurações", Icon: Settings },
];

const ROLE_LABELS = {
  administrador: "Administrador",
  representante: "Representante",
  agente: "Agente",
  cliente: "Cliente",
} as const;

function AdminPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [account, setAccount] = useState<RegisteredAccount | null>(null);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);
  const [assigning, setAssigning] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const searchAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearching(true);
    setAccount(null);
    setSearched(true);
    setErrorMessage(null);

    try {
      const result = await findRegisteredAccount({ data: { email } });
      setAccount(result);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Não foi possível pesquisar a conta.",
      );
    } finally {
      setSearching(false);
    }
  };

  const makeAgent = async () => {
    if (!account || account.roles.includes("agente")) return;
    setAssigning(true);
    setErrorMessage(null);

    try {
      await assignAgentRole({ data: { targetUserId: account.userId } });
      setAccount({ ...account, roles: [...account.roles, "agente"] });
      toast.success("Papel de agente atribuído.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Não foi possível atribuir o papel.",
      );
    } finally {
      setAssigning(false);
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(`Não foi possível terminar a sessão: ${error.message}`);
      return;
    }
    await navigate({ to: "/auth", replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex min-h-16 items-center justify-between gap-4 border-b border-gold-line/40 bg-header px-4 py-2 lg:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <div aria-label="Academia WalasBrehm" className="flex shrink-0 items-center gap-2">
            <span className="font-display text-3xl font-extrabold italic leading-none tracking-tight text-gold-title">
              WB
            </span>
            <span className="font-display text-xs font-bold leading-tight">
              Academia
              <br />
              WalasBrehm
            </span>
          </div>
          <div className="hidden border-l border-gold-line/40 pl-4 sm:block">
            <p className="font-display text-sm font-semibold">Área administrativa</p>
            <p className="text-xs text-muted-foreground">Gestão de acessos</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-gold-line/40 bg-surface px-3 py-1.5 text-xs text-gold-title sm:flex">
            <ShieldCheck className="size-4" />
            Acesso restrito
          </span>
          <button
            type="button"
            onClick={signOut}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-surface hover:text-foreground"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </header>

      <div className="grid flex-1 md:min-h-[calc(100vh-4rem)] md:grid-cols-[180px_minmax(0,1fr)] xl:grid-cols-[200px_minmax(0,1fr)_300px]">
        <aside className="border-b border-gold-line/30 bg-sidebar p-3 md:border-b-0 md:border-r">
          <p className="mb-3 px-3 pt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Administração
          </p>
          <nav
            aria-label="Navegação administrativa"
            className="grid grid-cols-2 gap-1 md:flex md:flex-col"
          >
            {ADMIN_NAV.map(({ label, Icon, active }) => (
              <button
                key={label}
                type="button"
                disabled={!active}
                aria-current={active ? "page" : undefined}
                title={active ? undefined : "Disponível numa próxima fase"}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  active
                    ? "bg-gold-gradient font-semibold text-primary-foreground shadow-[0_2px_12px_-4px_var(--gold)]"
                    : "cursor-not-allowed text-muted-foreground opacity-60"
                }`}
              >
                <Icon className="size-5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
          <div className="mt-4 hidden rounded-lg border border-gold-line/30 bg-surface p-3 text-xs leading-relaxed text-muted-foreground md:block">
            Apenas administradores podem alterar os papéis das contas.
          </div>
        </aside>

        <main className="min-w-0 p-4 lg:p-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-gold">
                <UsersRound className="size-4" />
                Equipa
              </p>
              <h1 className="font-display text-2xl font-bold sm:text-3xl">
                Utilizadores e acessos
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Encontre uma conta já criada e atribua-lhe o papel de agente. Esta ação não cria
                contas nem envia convites.
              </p>
            </div>

            <form
              onSubmit={searchAccount}
              className="rounded-xl border border-gold-line/40 bg-surface p-4 sm:p-5"
            >
              <label htmlFor="account-email" className="mb-2 block text-sm font-semibold">
                E-mail da conta
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-lg border border-foreground/20 bg-field px-3 focus-within:border-gold">
                  <Mail className="size-4 shrink-0 text-muted-foreground" />
                  <input
                    id="account-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nome@exemplo.com"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <button
                  type="submit"
                  disabled={searching}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gold-gradient px-5 text-sm font-semibold text-primary-foreground shadow-[0_4px_18px_-6px_var(--gold)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                >
                  {searching ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <Search className="size-4" />
                  )}
                  {searching ? "A pesquisar…" : "Pesquisar conta"}
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                A pessoa precisa criar a conta primeiro. Pesquise pelo mesmo e-mail usado no
                cadastro.
              </p>
            </form>

            {errorMessage && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-alert/40 bg-alert/10 p-3 text-sm text-foreground"
              >
                {errorMessage}
              </p>
            )}

            {!searching && searched && !errorMessage && !account && (
              <div className="mt-4 rounded-xl border border-foreground/10 bg-surface p-5 text-sm">
                Não encontramos uma conta com esse e-mail. Confirme o endereço e se a conta já foi
                criada.
              </div>
            )}

            {!searching && !searched && (
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-foreground/10 bg-surface p-4 text-sm text-muted-foreground">
                <UserRound className="mt-0.5 size-5 shrink-0 text-gold" />
                <p>
                  Pesquise uma conta para ver os papéis atuais e, se necessário, atribuir o acesso
                  de agente.
                </p>
              </div>
            )}

            {account && (
              <article className="mt-4 rounded-xl border border-gold-line/40 bg-surface p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-online">
                      Conta encontrada
                    </p>
                    <h2 className="mt-1 truncate font-display text-lg font-semibold">
                      {account.name || "Nome não informado"}
                    </h2>
                    <p className="mt-1 break-all text-sm text-muted-foreground">{account.email}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {account.emailConfirmedAt
                        ? "E-mail confirmado"
                        : "E-mail ainda não confirmado"}
                      {account.accountStatus ? ` · Conta ${account.accountStatus}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {account.roles.length > 0 ? (
                      account.roles.map((role) => (
                        <span
                          key={role}
                          className="rounded-full border border-gold-line/40 bg-background px-3 py-1 text-xs font-medium"
                        >
                          {ROLE_LABELS[role]}
                        </span>
                      ))
                    ) : (
                      <span className="rounded-full border border-foreground/15 bg-background px-3 py-1 text-xs text-muted-foreground">
                        Sem papel atribuído
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-5 border-t border-foreground/10 pt-4">
                  <button
                    type="button"
                    onClick={makeAgent}
                    disabled={assigning || account.roles.includes("agente")}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gold-gradient px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_4px_18px_-6px_var(--gold)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {assigning ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="size-4" />
                    )}
                    {assigning
                      ? "A atribuir…"
                      : account.roles.includes("agente")
                        ? "Papel de agente já atribuído"
                        : "Atribuir papel de agente"}
                  </button>
                </div>
              </article>
            )}
          </div>
        </main>

        <aside className="hidden border-l border-gold-line/30 bg-surface/40 p-5 xl:block">
          <h2 className="font-display font-semibold">Como adicionar um agente</h2>
          <ol className="mt-4 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-gradient text-xs font-bold text-primary-foreground">
                1
              </span>
              A pessoa cria a conta normalmente na plataforma.
            </li>
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-gradient text-xs font-bold text-primary-foreground">
                2
              </span>
              Pesquise aqui o e-mail utilizado no cadastro.
            </li>
            <li className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-gradient text-xs font-bold text-primary-foreground">
                3
              </span>
              Confirme a conta encontrada e atribua o papel de agente.
            </li>
          </ol>
          <div className="mt-6 rounded-lg border border-gold-line/30 bg-background p-3 text-xs leading-relaxed text-muted-foreground">
            A atribuição é validada no servidor. Só administradores autenticados podem alterar
            papéis.
          </div>
        </aside>
      </div>
    </div>
  );
}
