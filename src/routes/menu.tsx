import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { categories, site } from "@/lib/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Wonder Waffles | Sivakasi" },
      { name: "description", content: "Choose a category: waffles, mini pancakes, toppings, thick shakes and chillers." },
      { property: "og:title", content: "Menu — Wonder Waffles" },
      { property: "og:description", content: "Browse the Wonder Waffles menu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <Link to="/" className="tap inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 text-sm font-semibold text-secondary-foreground ring-1 ring-border">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Home
        </Link>
        <Reveal className="mt-8 text-center">
          <p className="eyebrow text-primary">Our Menu</p>
          <h1 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">Choose a Category</h1>
        </Reveal>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {categories.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={Math.min(i, 4) * 70}>
              <Link to={c.path} className="tap group block overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border hover:shadow-lift">
                <div className="relative aspect-16/10 w-full overflow-hidden">
                  <img src={c.image} alt={c.imageAlt} loading="lazy" width={1200} height={912} className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                  <div className="image-veil absolute inset-0" />
                  <h2 className="absolute inset-x-0 bottom-0 px-5 pb-4 font-display text-2xl text-primary-foreground">{c.name}</h2>
                </div>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-4">
                  <p className="min-w-0 truncate text-sm text-muted-foreground">View items & prices</p>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 pb-4 text-center text-xs tracking-wide text-muted-foreground">{site.vegNote} · {site.taxNote}</p>
      </section>
      <SiteFooter />
    </main>
  );
}
