import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { StoreShell, type NavKey } from "@/components/store/shell";
import { AgentCard, Benefits, Categories, DeliveryCard, Hero, ProductCarousel, TrackingCard } from "@/components/store/home";
import { SocialLinks } from "@/components/store/brand";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { useCart, useFavorites } from "@/lib/store-state";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Academia WalasBrehm — Loja Digital Premium" },
      { name: "description", content: "Smartphones, notebooks, gaming e muito mais com entrega em todo Angola e atendimento em tempo real." },
      { property: "og:title", content: "Academia WalasBrehm — Loja Digital Premium" },
      { property: "og:description", content: "Inovação, qualidade e confiança num só lugar. Entrega em todo Angola." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClientHome,
});

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function ClientHome() {
  const [active, setActive] = useState<NavKey>("inicio");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [tab, setTab] = useState<"vendidos" | "novidades">("vendidos");
  const { favs, toggle } = useFavorites();
  const cart = useCart();

  const products = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => (!category || p.category === category) && (!onlyFavs || favs.includes(p.code))
      && (!q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || CATEGORIES.find((c) => c.slug === p.category)?.name.toLowerCase().includes(q)))
      .sort((a, b) => (tab === "vendidos" ? b.sold - a.sold : a.addedDaysAgo - b.addedDaysAgo));
  }, [search, category, onlyFavs, favs, tab]);

  const emptyText = onlyFavs ? "Ainda não tem produtos favoritos. Toque no coração de um produto para guardá-lo."
    : search ? `Nenhum produto encontrado para “${search}”.` : "Nenhum produto nesta categoria por enquanto.";

  const onNav = (k: NavKey) => {
    setActive(k);
    setOnlyFavs(k === "favoritos");
    const target = k === "categorias" ? "categorias" : k === "favoritos" ? "produtos" : k === "chat" ? "agente" : k === "inicio" ? null : "rastreio";
    if (target) scrollTo(target); else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <StoreShell active={active} onNav={onNav} search={search} onSearch={(v) => { setSearch(v); if (v) scrollTo("produtos"); }}>
      <Hero onShop={() => scrollTo("produtos")} onDiscover={() => scrollTo("categorias")} />
      <Benefits />
      <div className="grid gap-4 p-3 lg:grid-cols-[1fr_272px] lg:p-5">
        <div className="min-w-0 space-y-5">
          <Categories selected={category} onSelect={(c) => { setCategory(c); setOnlyFavs(false); }} />
          <ProductCarousel products={products} tab={tab} onTab={setTab} favs={favs} onFav={toggle} emptyText={emptyText}
            onAdd={(p) => { cart.add(p.code); toast.success(`${p.name} adicionado ao carrinho`, { description: `${cart.count + 1} artigo(s) no carrinho` }); }} />
        </div>
        <div className="space-y-3 lg:pt-1">
          <AgentCard />
          <TrackingCard />
          <DeliveryCard />
          <div className="rounded-xl bg-surface p-2.5 lg:hidden"><SocialLinks /></div>
        </div>
      </div>
    </StoreShell>
  );
}
