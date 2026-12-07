import { Link } from "@tanstack/react-router";
import {
  ShoppingCart, ArrowRight, CirclePlay, ShieldCheck, Headset, Truck, CreditCard, Star, LayoutGrid,
  ChevronDown, Flame, Heart, ChevronLeft, ChevronRight, MessageCircle, Search, Check, MapPin,
  Smartphone, Laptop, Watch, Headphones,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { CATEGORIES, discountPercent, formatKz, type Product } from "@/lib/catalog";
import { TRACKING_STEPS, normalizeTrackingCode, trackingStates } from "@/lib/tracking";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { GoldButton } from "./brand";

export function Hero({ onShop, onDiscover }: { onShop: () => void; onDiscover: () => void }) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_60%,oklch(0.42_0.09_70/0.55),transparent_60%),linear-gradient(180deg,oklch(0.14_0.02_60),var(--background))]">
      <GoldWaves />
      <div className="relative grid min-h-[300px] items-center gap-4 px-5 py-7 md:grid-cols-[1fr_1.1fr] lg:min-h-[290px] lg:px-10">
        <div className="relative z-10">
          <p className="text-xl font-medium lg:text-2xl">Bem-vindo à</p>
          <h1 className="font-display text-[40px] font-extrabold leading-[1.02] lg:text-[52px]">
            Academia<br /><span className="bg-gold-gradient bg-clip-text text-transparent">WalasBrehm</span>
          </h1>
          <p className="mt-2 max-w-sm text-lg leading-snug lg:text-xl">Inovação, qualidade e confiança num só lugar!</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <GoldButton onClick={onShop}><ShoppingCart className="size-5" /> Comprar Agora <ArrowRight className="size-4" /></GoldButton>
            <button onClick={onDiscover} className="inline-flex items-center gap-2 rounded-full border border-foreground/50 px-4 py-2.5 font-semibold hover:bg-foreground/5">
              <CirclePlay className="size-6" /> Conheça a Plataforma
            </button>
          </div>
        </div>
        <div className="relative hidden h-[240px] md:block">
          <p className="absolute right-2 top-0 z-10 max-w-[230px] -rotate-6 text-right font-script text-2xl leading-snug lg:text-[28px]">Conectamos você com o que há de melhor!</p>
          <div className="absolute bottom-3 left-1/2 h-14 w-[80%] -translate-x-1/2 rounded-[50%] bg-[linear-gradient(180deg,oklch(0.55_0.1_75),oklch(0.2_0.03_70))] shadow-[0_0_40px_var(--gold-line)]" />
          <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 items-end gap-3">
            <DeviceTile Icon={Smartphone} className="h-36 w-20" />
            <DeviceTile Icon={Laptop} className="h-32 w-44" />
            <DeviceTile Icon={Headphones} className="h-20 w-20" />
            <DeviceTile Icon={Watch} className="h-24 w-20" />
          </div>
        </div>
      </div>
    </section>
  );
}

function DeviceTile({ Icon, className }: { Icon: typeof Smartphone; className?: string }) {
  return (
    <div className={cn("grid place-items-center rounded-2xl border border-gold/50 bg-[linear-gradient(160deg,oklch(0.3_0.02_270),oklch(0.12_0.01_270))] shadow-[0_10px_30px_-10px_var(--gold)]", className)}>
      <Icon className="size-10 text-gold-light" strokeWidth={1.4} />
    </div>
  );
}

function GoldWaves() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden>
      {[0, 14, 28].map((o) => (
        <path key={o} d={`M420 ${300 - o} C 560 ${200 - o}, 640 ${260 - o}, 800 ${90 - o}`} fill="none" stroke="var(--gold)" strokeOpacity={0.55 - o / 80} strokeWidth="2" />
      ))}
    </svg>
  );
}

const BENEFITS = [
  { Icon: ShieldCheck, a: "Compra Segura", b: "e Confiável" },
  { Icon: Headset, a: "Atendimento", b: "em Tempo Real" },
  { Icon: Truck, a: "Entrega em", b: "Todo Angola" },
  { Icon: CreditCard, a: "Pagamento por", b: "Referência Bancária" },
  { Icon: Star, a: "Acompanhamento", b: "em Tempo Real" },
];

export function Benefits() {
  return (
    <div className="no-scrollbar mx-3 -mt-2 flex overflow-x-auto rounded-xl border border-gold-line bg-surface/95 py-3 lg:mx-5">
      {BENEFITS.map(({ Icon, a, b }, i) => (
        <div key={a + b} className={cn("flex min-w-[170px] flex-1 items-center justify-center gap-3 px-3", i > 0 && "border-l border-gold/60")}>
          <Icon className="size-8 shrink-0 text-gold" fill="var(--gold-line)" strokeWidth={1.8} />
          <p className="text-sm font-medium leading-tight">{a}<br /><span className="font-normal">{b}</span></p>
        </div>
      ))}
    </div>
  );
}

export function SectionTitle({ icon, first, gold, action }: { icon: React.ReactNode; first: string; gold?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 font-display text-lg font-bold lg:text-xl">
        {icon} <span>{first} {gold && <span className="text-gold-title">{gold}</span>}</span>
      </h2>
      {action}
    </div>
  );
}

export function Categories({ selected, onSelect }: { selected: string | null; onSelect: (slug: string | null) => void }) {
  const [more, setMore] = useState(false);
  return (
    <section id="categorias" className="scroll-mt-28">
      <SectionTitle icon={<LayoutGrid className="size-5 text-gold" fill="currentColor" />} first="Categorias em" gold="Destaque"
        action={<button onClick={() => onSelect(null)} className="flex items-center gap-1 text-sm font-semibold text-gold-title">Ver Todas <ArrowRight className="size-4" /></button>} />
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {(more ? CATEGORIES : CATEGORIES.slice(0, 8)).map(({ slug, name, icon: Icon }) => (
          <button key={slug} onClick={() => onSelect(selected === slug ? null : slug)}
            className={cn("flex h-[104px] min-w-[96px] flex-1 flex-col items-center justify-end gap-2 rounded-xl border bg-surface-2 px-2 pb-3 transition",
              selected === slug ? "border-gold" : "border-transparent hover:border-gold-line")}>
            <Icon className="size-11 text-foreground/90" strokeWidth={1.3} />
            <span className="text-[13px]">{name}</span>
          </button>
        ))}
        <button onClick={() => setMore(!more)} className="flex h-[104px] min-w-[104px] flex-col items-center justify-center gap-2 rounded-xl bg-surface-2 px-2">
          <LayoutGrid className="size-10 text-gold" fill="currentColor" />
          <span className="flex items-center gap-1 text-[12px]">Mais Categorias <ChevronDown className="size-3" /></span>
        </button>
      </div>
    </section>
  );
}

export function ProductCarousel({ products, tab, onTab, favs, onFav, onAdd, emptyText }: {
  products: Product[]; tab: "vendidos" | "novidades"; onTab: (t: "vendidos" | "novidades") => void;
  favs: string[]; onFav: (c: string) => void; onAdd: (p: Product) => void; emptyText: string;
}) {
  const [api, setApi] = useState<CarouselApi>();
  return (
    <section id="produtos" className="scroll-mt-28">
      <SectionTitle icon={<Flame className="size-5 text-gold" fill="currentColor" />} first="Produtos em" gold="Destaque"
        action={
          <div className="flex rounded-full bg-surface-2 p-0.5 text-sm">
            <button onClick={() => onTab("vendidos")} className={cn("rounded-full px-4 py-1.5 font-semibold", tab === "vendidos" ? "bg-gold-gradient text-primary-foreground" : "text-foreground")}>Mais Vendidos</button>
            <button onClick={() => onTab("novidades")} className={cn("flex items-center gap-1 rounded-full px-4 py-1.5 font-semibold", tab === "novidades" ? "bg-gold-gradient text-primary-foreground" : "text-foreground")}>Novidades <ChevronDown className="size-3.5" /></button>
          </div>
        } />
      {products.length === 0 ? (
        <div className="grid h-[200px] place-items-center rounded-xl border border-dashed border-gold-line text-center text-muted-foreground">
          <div><Search className="mx-auto mb-2 size-7 text-gold" />{emptyText}</div>
        </div>
      ) : (
        <div className="relative">
          <Carousel setApi={setApi} opts={{ align: "start" }}>
            <CarouselContent className="-ml-3">
              {products.map((p) => (
                <CarouselItem key={p.code} className="basis-[48%] pl-3 sm:basis-1/3 xl:basis-1/5">
                  <ProductCard p={p} fav={favs.includes(p.code)} onFav={() => onFav(p.code)} onAdd={() => onAdd(p)} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <button aria-label="Anterior" onClick={() => api?.scrollPrev()} className="absolute -left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-foreground/40 bg-background"><ChevronLeft className="size-5" /></button>
          <button aria-label="Seguinte" onClick={() => api?.scrollNext()} className="absolute -right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-foreground/40 bg-background"><ChevronRight className="size-5" /></button>
        </div>
      )}
    </section>
  );
}

const AVAIL_CLS: Record<Product["availability"], string> = {
  "Disponível": "bg-novo text-white",
  "Sob consulta": "bg-gold text-primary-foreground",
  "Indisponível": "bg-product-ink/70 text-white",
};

function ProductCard({ p, fav, onFav, onAdd }: { p: Product; fav: boolean; onFav: () => void; onAdd: () => void }) {
  const d = discountPercent(p);
  const Icon = p.icon;
  return (
    <article className="flex h-full flex-col rounded-xl bg-product-card p-3 text-product-ink">
      <div className="relative grid h-[96px] place-items-center">
        {p.badge === "novo" ? <span className="absolute left-0 top-0 rounded-md bg-novo px-1.5 py-0.5 text-xs font-bold text-white">Novo</span>
          : d > 0 ? <span className="absolute left-0 top-0 rounded-md bg-discount-bg px-1.5 py-0.5 text-xs font-bold text-discount-ink">-{d}%</span> : null}
        <button aria-label={fav ? "Remover dos favoritos" : "Adicionar aos favoritos"} onClick={onFav} className="absolute right-0 top-0">
          <Heart className={cn("size-5", fav ? "text-discount-ink" : "text-product-ink")} fill={fav ? "currentColor" : "none"} />
        </button>
        <div className="grid size-20 place-items-center rounded-2xl bg-[linear-gradient(160deg,oklch(0.32_0.03_270),oklch(0.14_0.01_270))]">
          <Icon className="size-10 text-gold-light" strokeWidth={1.4} />
        </div>
        <span className={cn("absolute bottom-0 left-0 rounded px-1.5 text-[10px] font-semibold", AVAIL_CLS[p.availability])}>{p.availability}</span>
      </div>
      <h3 className="mt-2 truncate text-[15px] font-semibold">{p.name}</h3>
      <p className="flex items-center gap-1 text-sm"><Star className="size-4 text-star" fill="currentColor" /> <span className="text-star">{p.rating}</span> ({p.reviews})</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="font-display text-[17px] font-bold">{formatKz(p.price)}</span>
        {p.oldPrice && <span className="text-xs text-product-ink/60 line-through">{formatKz(p.oldPrice)}</span>}
      </p>
      <button disabled={p.availability === "Indisponível"} onClick={onAdd}
        className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-full bg-gold-gradient py-2 pt-2 text-[13px] font-semibold text-primary-foreground disabled:opacity-50 [&]:mt-3">
        <ShoppingCart className="size-4" /> {p.availability === "Indisponível" ? "Indisponível" : "Adicionar ao Carrinho"}
      </button>
    </article>
  );
}

export function AgentCard() {
  const { session } = useAuth();
  return (
    <section id="agente" className="relative scroll-mt-28 overflow-hidden rounded-xl border border-gold-line bg-[linear-gradient(135deg,var(--surface),oklch(0.25_0.05_75))] p-4">
      <div className="absolute -right-4 bottom-0 grid size-32 place-items-center rounded-full bg-gold/15">
        <Headset className="size-16 text-gold" strokeWidth={1.3} />
      </div>
      <h3 className="relative font-display text-xl font-bold leading-tight">Fale com<br /><span className="text-gold-title">um Agente</span></h3>
      <p className="relative mt-1 text-sm leading-snug">Estamos online<br />para ajudá-lo!</p>
      {session ? (
        <button onClick={() => toast("O chat com agentes será ativado na próxima fase da plataforma.")}
          className="relative mt-3 inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-1.5 text-sm font-semibold text-background">
          <MessageCircle className="size-4" /> Iniciar Chat <ArrowRight className="size-4" />
        </button>
      ) : (
        <Link to="/auth" className="relative mt-3 inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-1.5 text-sm font-semibold text-background">
          <MessageCircle className="size-4" /> Iniciar Chat <ArrowRight className="size-4" />
        </Link>
      )}
      <p className="relative mt-2 flex items-center gap-1.5 text-sm"><span className="size-2 rounded-full bg-online" /> Online</p>
    </section>
  );
}

export function TrackingCard() {
  const { session } = useAuth();
  const [code, setCode] = useState("");
  const [result, setResult] = useState<string | null>(null);
  useEffect(() => { if (!session) setResult(null); }, [session]);
  const states = trackingStates(-1);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const c = normalizeTrackingCode(code);
    if (!c) { setResult("Digite o código da sua encomenda."); return; }
    // Orders are created in a later phase; a signed-in customer has none yet.
    setResult(`Não encontrámos a encomenda ${c} na sua conta.`);
  };
  return (
    <section id="rastreio" className="scroll-mt-28 rounded-xl border border-gold-line bg-surface p-3">
      <h3 className="mb-2 flex items-center gap-2 font-semibold"><Truck className="size-6 text-gold" fill="var(--gold-line)" /> Rastreie sua Encomenda</h3>
      {session ? (
        <form onSubmit={submit} className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Digite o código..." aria-label="Código da encomenda"
            className="h-9 min-w-0 flex-1 rounded-md bg-product-card px-3 text-sm text-product-ink outline-none placeholder:text-product-ink/50" />
          <button aria-label="Rastrear" className="grid size-9 place-items-center rounded-md bg-gold-gradient text-primary-foreground"><Search className="size-5" /></button>
        </form>
      ) : (
        <Link to="/auth" className="block rounded-md bg-surface-2 px-3 py-2 text-sm text-muted-foreground">Entre na sua conta para rastrear as suas encomendas.</Link>
      )}
      <div className="mt-2 rounded-lg bg-product-card p-3 text-product-ink">
        <p className="text-center text-xs">{result ?? "Acompanhe o status do seu pedido em tempo real."}</p>
        <ol className="mt-3 flex items-start">
          {TRACKING_STEPS.map((s, i) => (
            <li key={s} className="relative flex flex-1 flex-col items-center" title={s}>
              {i > 0 && <span className="absolute right-1/2 top-[9px] h-0.5 w-full bg-gold" />}
              <span className={cn("relative grid size-5 place-items-center rounded-full border-2 border-gold",
                states[i] === "done" ? "bg-gold" : "bg-product-card")}>
                {states[i] === "done" && <Check className="size-3" strokeWidth={3} />}
              </span>
              <span className="mt-1 text-center text-[8.5px] leading-tight">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DeliveryCard() {
  return (
    <section className="relative overflow-hidden rounded-xl border border-gold-line bg-[linear-gradient(110deg,var(--surface)_45%,oklch(0.4_0.16_25)_75%,oklch(0.15_0_0))] p-4">
      <div className="flex items-center gap-3">
        <MapPin className="size-10 text-gold" fill="var(--gold-line)" />
        <div>
          <p className="font-display text-lg font-bold leading-tight">Entrega em<br /><span className="text-gold-title">Todo Angola</span></p>
          <p className="text-xs">Mais perto de si!</p>
        </div>
      </div>
    </section>
  );
}
