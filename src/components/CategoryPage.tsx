import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { useCart } from "@/components/CartProvider";
import { site, type Base, type Category, type MenuItem, type Section } from "@/lib/menu";

function Price({ value }: { value: number }) {
  return (
    <span className="font-display text-lg font-semibold tabular-nums text-secondary-foreground sm:text-xl">
      <span className="mr-0.5 text-sm font-normal text-muted-foreground">₹</span>
      {value}
    </span>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="tap mt-1 inline-flex min-h-8 items-center gap-1 rounded-full bg-primary px-2.5 text-xs font-semibold text-primary-foreground"
    >
      <Plus className="size-3.5" aria-hidden="true" />
      Add
    </button>
  );
}

function SectionCard({ section, index, base }: { section: Section; index: number; base: Base | undefined }) {
  const { add } = useCart();
  const hasCols = !!section.columns;
  const extra = base?.extra ?? 0;

  const addItem = (item: MenuItem, priceIndex: number) => {
    const p = item.prices[priceIndex];
    if (!p) return;
    const parts = [p.label, base ? `${base.name} base` : undefined].filter(Boolean);
    add({
      name: item.name,
      ...(parts.length ? { option: parts.join(" · ") } : {}),
      unitPrice: p.amount + extra,
    });
  };

  return (
    <Reveal as="section" delay={Math.min(index, 4) * 60} className="scroll-mt-24">
      <div className="overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border">
        {section.image ? (
          <div className="relative aspect-16/10 w-full overflow-hidden">
            <img src={section.image} alt={section.imageAlt ?? section.title} loading="lazy" width={1200} height={912} className="size-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]" />
            <div className="image-veil absolute inset-0" />
            <h2 className="absolute inset-x-0 bottom-0 px-5 pb-4 font-display text-2xl text-primary-foreground drop-shadow-sm sm:text-3xl">{section.title}</h2>
          </div>
        ) : (
          <h2 className="px-5 pt-6 font-display text-2xl text-foreground sm:text-3xl">{section.title}</h2>
        )}
        <div className="px-5 pt-5 pb-6">
          {hasCols ? (
            <div className="grid grid-cols-[minmax(0,1fr)_4.25rem_4.25rem] items-center gap-x-2 pb-2">
              <span className="eyebrow text-muted-foreground">Item</span>
              <span className="eyebrow text-right text-muted-foreground">{section.columns?.[0]}</span>
              <span className="eyebrow text-right text-muted-foreground">{section.columns?.[1]}</span>
            </div>
          ) : null}
          <ul className="divide-y divide-border">
            {section.items.map((item) => (
              <li
                key={item.name}
                className={hasCols ? "grid grid-cols-[minmax(0,1fr)_4.25rem_4.25rem] items-center gap-x-2 py-3" : "flex min-w-0 items-center justify-between gap-3 py-3"}
              >
                <span className="min-w-0 text-[0.95rem] leading-snug font-medium text-foreground">{item.name}</span>
                {hasCols ? (
                  item.prices.map((p, i) => (
                    <span key={p.label} className="flex flex-col items-end">
                      <Price value={p.amount} />
                      <AddButton label={`Add ${item.name} ${p.label ?? ""}`.trim()} onClick={() => addItem(item, i)} />
                    </span>
                  ))
                ) : (
                  <span className="flex shrink-0 items-center gap-3">
                    <Price value={item.prices[0]?.amount ?? 0} />
                    <AddButton label={`Add ${item.name}`} onClick={() => addItem(item, 0)} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

function BackToMenu({ variant = "solid" }: { variant?: "solid" | "quiet" }) {
  return (
    <Link
      to="/menu"
      className={
        variant === "solid"
          ? "tap inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-card hover:shadow-lift"
          : "tap inline-flex min-h-11 items-center gap-2 rounded-full bg-card/85 px-4 text-sm font-semibold text-secondary-foreground ring-1 ring-border backdrop-blur"
      }
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to Menu
    </Link>
  );
}

export function CategoryPage({ category }: { category: Category }) {
  const [baseName, setBaseName] = useState(category.bases?.[0]?.name);
  const base = category.bases?.find((b) => b.name === baseName);

  return (
    <main className="min-h-screen bg-background">
      <div className="relative h-64 w-full overflow-hidden sm:h-80">
        <img src={category.image} alt={category.imageAlt} width={1200} height={912} className="size-full object-cover" />
        <div className="image-veil absolute inset-0" />
        <div className="absolute top-4 left-4">
          <BackToMenu variant="quiet" />
        </div>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-5">
          <p className="eyebrow text-primary-foreground/80">Wonder Waffles</p>
          <h1 className="mt-1 font-display text-3xl text-primary-foreground sm:text-4xl">{category.name}</h1>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        {category.bases ? (
          <Reveal className="mb-8 rounded-3xl bg-accent px-5 py-5 ring-1 ring-border">
            <h2 className="eyebrow text-accent-foreground">Choose your Base</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {category.bases.map((b) => {
                const selected = b.name === baseName;
                return (
                  <li key={b.name}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setBaseName(b.name)}
                      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-card ring-2 ${selected ? "bg-card text-foreground ring-primary" : "bg-card text-foreground ring-transparent"}`}
                    >
                      {b.name}
                      {b.extra ? <span className="font-semibold text-gold-foreground">+{b.extra}</span> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ) : null}
        <div className="space-y-8">
          {category.sections.map((s, i) => (
            <SectionCard key={s.title} section={s} index={i} base={base} />
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">{site.taxNote}</p>
        <div className="mt-8 flex justify-center pb-4">
          <BackToMenu />
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
