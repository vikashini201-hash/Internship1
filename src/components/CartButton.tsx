import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/components/CartProvider";
import { cartCount, cartTotal, orderWhatsAppLink } from "@/lib/cart";
import { site } from "@/lib/menu";

export function CartButton() {
  const { lines, change, remove, clear } = useCart();
  const count = cartCount(lines);
  const total = cartTotal(lines);

  return (
    <Sheet>
      {count > 0 ? (
        <SheetTrigger asChild>
          <button
            type="button"
            className="tap fixed bottom-14 left-1/2 z-40 inline-flex min-h-12 -translate-x-1/2 items-center gap-3 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lift"
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            <span>View Cart · {count} {count === 1 ? "item" : "items"}</span>
            <span className="font-display text-base">₹{total}</span>
          </button>
        </SheetTrigger>
      ) : null}
      <SheetContent side="bottom" className="max-h-[85svh] overflow-y-auto rounded-t-3xl bg-background">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl">Your Cart</SheetTitle>
        </SheetHeader>
        <div className="mx-auto w-full max-w-3xl px-4 pb-6">
          {lines.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Your cart is empty.</p>
          ) : (
            <>
              <ul className="divide-y divide-border">
                {lines.map((l) => (
                  <li key={l.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{l.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {l.option ? `${l.option} · ` : ""}₹{l.unitPrice} each
                      </p>
                      <p className="mt-1 font-display font-semibold text-secondary-foreground">₹{l.unitPrice * l.qty}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button type="button" aria-label={`Decrease ${l.name}`} onClick={() => change(l.key, -1)} className="grid size-9 place-items-center rounded-full bg-secondary text-secondary-foreground">
                        <Minus className="size-4" />
                      </button>
                      <span className="w-7 text-center font-semibold tabular-nums" aria-label="Quantity">{l.qty}</span>
                      <button type="button" aria-label={`Increase ${l.name}`} onClick={() => change(l.key, 1)} className="grid size-9 place-items-center rounded-full bg-secondary text-secondary-foreground">
                        <Plus className="size-4" />
                      </button>
                      <button type="button" aria-label={`Remove ${l.name}`} onClick={() => remove(l.key)} className="ml-1 grid size-9 place-items-center rounded-full text-destructive">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                <span className="eyebrow text-muted-foreground">Total</span>
                <span className="font-display text-2xl font-semibold text-foreground" data-testid="cart-total">₹{total}</span>
              </div>
              <p className="mt-1 text-right text-xs text-muted-foreground">{site.taxNote}</p>
              <a
                href={orderWhatsAppLink(lines, site.whatsappDigits)}
                target="_blank"
                rel="noopener noreferrer"
                className="tap mt-5 flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-card"
              >
                Buy · Send order on WhatsApp
              </a>
              <button type="button" onClick={clear} className="mt-4 text-sm font-medium text-muted-foreground underline">
                Clear cart
              </button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
