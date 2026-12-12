import { createFileRoute } from "@tanstack/react-router";
import {
  Archive,
  Bell,
  CircleHelp,
  Inbox,
  MessageCircle,
  Package,
  Settings,
  ShieldAlert,
  ShoppingBag,
  UsersRound,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Administração — Academia WalasBrehm" },
      { name: "description", content: "Prévia local da área administrativa da Academia WalasBrehm." },
    ],
  }),
  component: AdminPage,
});

const ADMIN_NAV = [
  { label: "Atendimentos", Icon: Inbox, active: true },
  { label: "Produtos", Icon: Package },
  { label: "Pedidos", Icon: ShoppingBag },
  { label: "Clientes", Icon: UsersRound },
  { label: "Arquivo", Icon: Archive },
  { label: "Configurações", Icon: Settings },
];

function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex min-h-16 items-center justify-between gap-4 border-b border-gold-line/40 bg-header px-4 py-2 lg:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <div aria-label="Academia WalasBrehm" className="flex shrink-0 items-center gap-2">
            <span className="font-display text-3xl font-extrabold italic leading-none tracking-tight text-gold-title">WB</span>
            <span className="font-display text-xs font-bold leading-tight">Academia<br />WalasBrehm</span>
          </div>
          <div className="hidden border-l border-gold-line/40 pl-4 sm:block">
            <p className="font-display text-sm font-semibold">Área administrativa</p>
            <p className="text-xs text-muted-foreground">Academia WalasBrehm</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-gold-line/40 bg-surface px-3 py-1.5 text-xs text-gold-title">
          <ShieldAlert className="size-4 shrink-0" />
          <span>Prévia local · sem autenticação</span>
        </div>
      </header>

      <div className="grid flex-1 md:min-h-[calc(100vh-4rem)] md:grid-cols-[170px_240px_minmax(0,1fr)] xl:grid-cols-[190px_280px_minmax(0,1fr)_280px]">
        <aside className="border-b border-gold-line/30 bg-sidebar p-3 md:border-b-0 md:border-r">
          <p className="mb-3 px-3 pt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Administração
          </p>
          <nav aria-label="Navegação administrativa" className="grid grid-cols-2 gap-1 md:flex md:flex-col">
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
            Esta prévia não consulta nem altera dados da plataforma.
          </div>
        </aside>

        <section aria-labelledby="admin-inbox-title" className="flex min-h-[280px] flex-col border-b border-gold-line/30 bg-background md:border-b-0 md:border-r">
          <div className="flex items-center justify-between border-b border-gold-line/30 px-4 py-4">
            <div>
              <h1 id="admin-inbox-title" className="font-display text-lg font-bold">Atendimentos</h1>
              <p className="text-xs text-muted-foreground">Caixa de entrada</p>
            </div>
            <Bell className="size-5 text-muted-foreground" aria-hidden="true" />
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
            <span className="mb-3 grid size-12 place-items-center rounded-full border border-gold-line/30 bg-surface text-gold">
              <Inbox className="size-6" />
            </span>
            <h2 className="text-sm font-semibold">Nenhum atendimento</h2>
            <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-muted-foreground">
              As conversas aparecerão aqui quando o atendimento estiver ligado.
            </p>
          </div>
        </section>

        <section aria-label="Conversa" className="flex min-h-[360px] flex-col border-b border-gold-line/30 bg-background md:border-b-0 md:border-r">
          <div className="flex min-h-[65px] items-center border-b border-gold-line/30 px-5">
            <p className="text-sm font-medium text-muted-foreground">Nenhuma conversa selecionada</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <span className="mb-4 grid size-16 place-items-center rounded-full border border-gold-line/30 bg-surface text-gold">
              <MessageCircle className="size-7" />
            </span>
            <h2 className="font-display text-lg font-semibold">Central de atendimento</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Selecione uma conversa para ver as mensagens. Nenhuma mensagem de exemplo é exibida nesta prévia.
            </p>
          </div>
          <div className="border-t border-gold-line/30 p-4">
            <div className="flex min-h-11 items-center gap-2 rounded-lg border border-foreground/10 bg-field px-3 text-sm text-muted-foreground">
              <CircleHelp className="size-4 shrink-0" />
              A resposta a mensagens será ativada numa próxima fase.
            </div>
          </div>
        </section>

        <aside aria-labelledby="admin-details-title" className="hidden min-h-[220px] bg-surface/40 xl:block">
          <div className="border-b border-gold-line/30 px-4 py-5">
            <h2 id="admin-details-title" className="font-display font-semibold">Detalhes</h2>
          </div>
          <div className="flex h-[calc(100%-65px)] min-h-[150px] flex-col items-center justify-center px-5 py-8 text-center">
            <span className="mb-3 grid size-11 place-items-center rounded-full border border-gold-line/30 bg-surface text-muted-foreground">
              <UsersRound className="size-5" />
            </span>
            <p className="text-sm font-medium">Sem cliente selecionado</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Os dados do cliente só serão apresentados numa conversa real.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
