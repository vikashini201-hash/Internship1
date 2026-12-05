export type CartLine = {
  key: string;
  name: string;
  /** Size label and/or base, e.g. "Large" or "Red Velvet base". */
  option?: string;
  unitPrice: number;
  qty: number;
};

export type NewLine = Omit<CartLine, "key" | "qty">;

export const lineKey = (l: NewLine) => `${l.name}|${l.option ?? ""}|${l.unitPrice}`;

export function addLine(lines: CartLine[], item: NewLine): CartLine[] {
  const key = lineKey(item);
  if (lines.some((l) => l.key === key)) {
    return lines.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
  }
  return [...lines, { ...item, key, qty: 1 }];
}

export function changeQty(lines: CartLine[], key: string, delta: number): CartLine[] {
  return lines.flatMap((l) => {
    if (l.key !== key) return [l];
    const qty = l.qty + delta;
    return qty > 0 ? [{ ...l, qty }] : [];
  });
}

export const removeLine = (lines: CartLine[], key: string) => lines.filter((l) => l.key !== key);
export const cartTotal = (lines: CartLine[]) => lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
export const cartCount = (lines: CartLine[]) => lines.reduce((s, l) => s + l.qty, 0);
