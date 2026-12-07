import { useCallback, useEffect, useState } from "react";

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch { /* ignore */ }
  }, [key]);
  const update = useCallback((next: T) => {
    setValue(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
  }, [key]);
  return [value, update] as const;
}

export function useFavorites() {
  const [favs, setFavs] = useStored<string[]>("wb:favoritos", []);
  const toggle = (code: string) => setFavs(favs.includes(code) ? favs.filter((c) => c !== code) : [...favs, code]);
  return { favs, toggle };
}

export function useCart() {
  const [items, setItems] = useStored<Record<string, number>>("wb:carrinho", {});
  const add = (code: string) => setItems({ ...items, [code]: (items[code] ?? 0) + 1 });
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return { items, add, count };
}

export function useLocation() {
  return useStored<string>("wb:provincia", "Luanda");
}
