import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { addLine, changeQty, removeLine, type CartLine, type NewLine } from "@/lib/cart";

type CartCtx = {
  lines: CartLine[];
  add: (item: NewLine) => void;
  change: (key: string, delta: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE = "ww-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE, JSON.stringify(lines));
  }, [lines, loaded]);

  const value: CartCtx = {
    lines,
    add: (item) => {
      setLines((l) => addLine(l, item));
      toast.success(`Added ${item.name}${item.option ? ` (${item.option})` : ""}`, { duration: 1500 });
    },
    change: (key, delta) => setLines((l) => changeQty(l, key, delta)),
    remove: (key) => setLines((l) => removeLine(l, key)),
    clear: () => setLines([]),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
