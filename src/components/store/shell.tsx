import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  House, LayoutGrid, ClipboardList, MessageCircleMore, LocateFixed, Heart, User, CircleHelp,
  Crown, Search, MapPin, ChevronDown, Bell, Menu, ArrowRight, LogOut, LogIn, X, ShieldCheck,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { ROLE_LABEL, useAuth, useProfile } from "@/lib/auth";
import { PROVINCES } from "@/lib/catalog";
import { useLocation } from "@/lib/store-state";
import { cn } from "@/lib/utils";
import { GoldButton, Logo, SocialLinks } from "./brand";

export type NavKey = "inicio" | "categorias" | "pedidos" | "chat" | "rastreio" | "favoritos" | "perfil" | "ajuda";

const NAV: { key: NavKey; label: string; Icon: typeof House; badge?: number }[] = [
  { key: "inicio", label: "Início", Icon: House },
  { key: "categorias", label: "Categorias", Icon: LayoutGrid },
  { key: "pedidos", label: "Meus Pedidos", Icon: ClipboardList },
  { key: "chat", label: "Chat com Agente", Icon: MessageCircleMore, badge: 1 },
  { key: "rastreio", label: "Rastreamento", Icon: LocateFixed },
  { key: "favoritos", label: "Favoritos", Icon: Heart },
  { key: "perfil", label: "Perfil", Icon: User },
  { key: "ajuda", label: "Ajuda", Icon: CircleHelp },
];

const BOTTOM: NavKey[] = ["inicio", "categorias", "chat", "pedidos", "perfil"];

const NOTIFICATIONS = [
  { t: "Bem-vindo à Academia WalasBrehm", d: "A sua conta de cliente está pronta." },
  { t: "Novidades em Smartphones", d: "Confira os novos modelos em destaque." },
  { t: "Entrega em Todo Angola", d: "Enviamos para as 18 províncias." },
];

export function StoreShell({ active, onNav, children, search, onSearch }: {
  active: NavKey; onNav: (k: NavKey) => void; children: ReactNode; search?: string | undefined; onSearch?: ((v: string) => void) | undefined;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const navigate = useNavigate();
  const profile = useProfile();
  const go = (k: NavKey) => {
    setMenuOpen(false);
    if (k === "perfil") { void navigate({ to: "/perfil" }); return; }
    if (k === "ajuda") { setHelpOpen(true); return; }
    onNav(k);
  };
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header search={search} onSearch={onSearch} onMenu={() => setMenuOpen(true)} profile={profile} />
      <div className="flex">
        <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[200px] shrink-0 flex-col border-r border-gold-line/30 bg-sidebar px-3 py-4 lg:flex">
          <SideNav active={active} onNav={go} isAdmin={profile?.role === "administrador"} onAdminNavigate={() => setMenuOpen(false)} />
        </aside>
        <main className="min-w-0 flex-1 pb-20 lg:pb-0">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-gold-line/50 bg-header px-1 pb-[env(safe-area-inset-bottom)] lg:hidden">
        {BOTTOM.map((k) => {
          const item = NAV.find((n) => n.key === k)!;
          const on = active === k;
          return (
            <button key={k} onClick={() => go(k)} className={cn("relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px]", on ? "text-gold" : "text-foreground/85")}>
              <item.Icon className="size-5" strokeWidth={on ? 2.5 : 2} />
              {k === "chat" ? "Chat" : item.label}
              {item.badge ? <span className="absolute right-[calc(50%-18px)] top-1 grid size-4 place-items-center rounded-full bg-alert text-[9px] font-bold text-white">{item.badge}</span> : null}
            </button>
          );
        })}
      </nav>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[260px] border-gold-line/40 bg-sidebar p-3 [&>button]:hidden">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="mb-4 flex items-center justify-between">
            <Logo className="h-9" />
            <button aria-label="Fechar menu" onClick={() => setMenuOpen(false)} className="p-1 text-muted-foreground"><X className="size-5" /></button>
          </div>
          <div className="flex h-[calc(100%-60px)] flex-col">
            <SideNav active={active} onNav={go} isAdmin={profile?.role === "administrador"} onAdminNavigate={() => setMenuOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
      <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
        <DialogContent className="border-gold-line bg-surface">
          <DialogHeader>
            <DialogTitle className="font-display text-gold-title">Ajuda</DialogTitle>
            <DialogDescription>Fale connosco pelos nossos canais oficiais ou inicie um chat com um agente.</DialogDescription>
          </DialogHeader>
          <SocialLinks className="justify-start py-2" />
          <GoldButton onClick={() => { setHelpOpen(false); onNav("chat"); }} className="self-start">Fale com um Agente <ArrowRight className="size-4" /></GoldButton>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SideNav({ active, onNav, isAdmin, onAdminNavigate }: {
  active: NavKey;
  onNav: (k: NavKey) => void;
  isAdmin: boolean;
  onAdminNavigate: () => void;
}) {
  return (
    <>
      <nav className="flex flex-col gap-1">
        {NAV.map(({ key, label, Icon, badge }) => (
          <button key={key} onClick={() => onNav(key)}
            className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] font-medium transition",
              active === key ? "bg-gold-gradient font-semibold text-primary-foreground shadow-[0_2px_12px_-4px_var(--gold)]" : "text-foreground hover:bg-surface-2")}>
            <Icon className="size-5 shrink-0" strokeWidth={active === key ? 2.5 : 2} />
            <span className="flex-1">{label}</span>
            {badge ? <span className="grid size-5 place-items-center rounded-full bg-alert text-[11px] font-bold text-white">{badge}</span> : null}
          </button>
        ))}
      </nav>
      {isAdmin && (
        <Link
          to="/admin"
          onClick={onAdminNavigate}
          className="mt-2 flex items-center gap-3 rounded-lg border border-gold-line/40 px-3 py-2.5 text-left text-[15px] font-semibold text-gold transition hover:bg-surface-2"
        >
          <ShieldCheck className="size-5 shrink-0 text-gold" />
          <span>Painel de Administração</span>
        </Link>
      )}
      <div className="mt-5 rounded-xl border border-gold-line bg-[radial-gradient(ellipse_at_bottom,var(--gold-line),transparent_70%)] p-4 text-center">
        <Crown className="mx-auto size-9 text-premium" fill="currentColor" />
        <p className="mt-1 font-display text-xl font-bold leading-tight text-premium">Walabrehm Premium</p>
        <p className="mt-1.5 text-sm text-foreground/90">Mais vantagens para si!</p>
        <GoldButton className="mt-3 px-4 py-1.5 text-sm">Saiba Mais <ArrowRight className="size-4" /></GoldButton>
      </div>
      <div className="mt-auto rounded-xl bg-surface p-2.5"><SocialLinks /></div>
    </>
  );
}

function Header({ search, onSearch, onMenu, profile }: {
  search?: string | undefined;
  onSearch?: ((v: string) => void) | undefined;
  onMenu: () => void;
  profile: { name: string; role: string | null } | null;
}) {
  const { session } = useAuth();
  const [province, setProvince] = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };
  return (
    <header className="sticky top-0 z-40 border-b border-gold-line/40 bg-header">
      <div className="flex h-[60px] items-center gap-3 px-3 lg:h-[72px] lg:gap-6 lg:px-5">
        <Link to="/" className="shrink-0 lg:w-[180px]"><Logo className="h-8 lg:h-11" /></Link>
        <button aria-label="Abrir menu" onClick={onMenu} className="text-foreground lg:hidden"><Menu className="size-6" /></button>
        <Menu className="hidden size-6 text-foreground lg:block" aria-hidden />
        <label className="hidden h-11 flex-1 items-center gap-3 rounded-full border border-foreground/25 bg-field px-4 md:flex">
          <Search className="size-5 text-foreground/80" />
          <input value={search ?? ""} onChange={(e) => onSearch?.(e.target.value)} placeholder="Pesquisar produtos, marcas..."
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-foreground/70" />
        </label>
        <div className="ml-auto flex items-center gap-3 lg:gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger className="hidden items-center gap-1.5 text-[15px] font-semibold md:flex">
              <MapPin className="size-5" fill="currentColor" stroke="var(--header)" /> {province} <ChevronDown className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="max-h-80 overflow-y-auto border-gold-line bg-popover">
              <DropdownMenuLabel>Província de entrega</DropdownMenuLabel>
              {PROVINCES.map((p) => <DropdownMenuItem key={p} onClick={() => setProvince(p)} className={cn(p === province && "text-gold")}>{p}</DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
          <Popover>
            <PopoverTrigger aria-label="Notificações" className="relative">
              <Bell className="size-6" fill="currentColor" />
              <span className="absolute -right-1.5 -top-1.5 grid size-[18px] place-items-center rounded-full bg-alert text-[11px] font-bold text-white">3</span>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-72 border-gold-line bg-popover p-0">
              <p className="border-b border-gold-line/40 px-4 py-2.5 font-semibold">Notificações</p>
              {NOTIFICATIONS.map((n) => (
                <div key={n.t} className="border-b border-foreground/5 px-4 py-2.5 last:border-0">
                  <p className="text-sm font-semibold">{n.t}</p><p className="text-xs text-muted-foreground">{n.d}</p>
                </div>
              ))}
            </PopoverContent>
          </Popover>
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2.5 text-left">
                <span className="grid size-9 place-items-center rounded-full border-2 border-gold bg-surface-2 font-display font-bold text-gold lg:size-11">
                  {(profile?.name ?? "C").charAt(0).toUpperCase()}
                </span>
                <span className="hidden leading-tight md:block">
                  <span className="block text-[15px] font-semibold">Olá, {profile?.name.split(" ")[0] ?? "Cliente"}</span>
                  <span className="block text-xs text-foreground/80">{profile?.role ? ROLE_LABEL[profile.role] : "Cliente"}</span>
                </span>
                <ChevronDown className="hidden size-4 md:block" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="border-gold-line bg-popover">
                <DropdownMenuItem onClick={() => navigate({ to: "/perfil" })}><User className="size-4" /> Perfil</DropdownMenuItem>
                {profile?.role === "administrador" && (
                  <DropdownMenuItem onClick={() => navigate({ to: "/admin" })}>
                    <ShieldCheck className="size-4 text-gold" /> Painel de Administração
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}><LogOut className="size-4" /> Sair</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/auth" className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-2 text-sm font-semibold text-primary-foreground">
              <LogIn className="size-4" /> Entrar
            </Link>
          )}
        </div>
      </div>
      <label className="mx-3 mb-3 flex h-10 items-center gap-3 rounded-full border border-foreground/25 bg-field px-4 md:hidden">
        <Search className="size-4 text-foreground/80" />
        <input value={search ?? ""} onChange={(e) => onSearch?.(e.target.value)} placeholder="Pesquisar produtos, marcas..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-foreground/70" />
      </label>
    </header>
  );
}
