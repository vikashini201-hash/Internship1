import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import hero from "@/assets/hero-waffle.jpg.asset.json";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wonder Waffles — Digital Menu | Sivakasi" },
      { name: "description", content: "Wonder Waffles, Sivakasi. Tap Explore Menu to browse waffles, mini pancakes, toppings, thick shakes and chillers." },
      { property: "og:title", content: "Wonder Waffles — Digital Menu" },
      { property: "og:description", content: "Sweet.. Rich.. Satisfying.. Explore the Wonder Waffles menu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative min-h-svh w-full overflow-hidden">
        <img src={hero.url} alt="Belgian waffle stack with chocolate sauce, strawberries and whipped cream" width={1600} height={1200} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="image-veil absolute inset-0" />
        <div className="relative flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
          <Logo className="max-w-[220px] drop-shadow-lg sm:max-w-[280px]" />
          <h1 className="mt-6 font-display text-4xl leading-tight text-primary-foreground sm:text-5xl">Wonder Waffles</h1>
          <p className="mt-3 font-display text-lg italic text-primary-foreground/90">{site.tagline.join(" ")}</p>
          <Link to="/menu" className="tap mt-9 inline-flex min-h-14 items-center gap-2 rounded-full bg-card px-9 text-base font-semibold tracking-wide text-secondary-foreground shadow-lift">
            Explore Menu
            <ChevronRight className="size-5" aria-hidden="true" />
          </Link>
          <p className="mt-6 text-xs tracking-wide text-primary-foreground/80">{site.vegNote} · {site.taxNote}</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
