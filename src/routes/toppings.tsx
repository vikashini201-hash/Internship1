import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import { getCategory } from "@/lib/menu";

const category = getCategory("toppings");

export const Route = createFileRoute("/toppings")({
  head: () => ({
    meta: [
      { title: "Toppings — Wonder Waffles Menu" },
      { name: "description", content: "Toppings at Wonder Waffles, Sivakasi. View items & prices." },
      { property: "og:title", content: "Toppings — Wonder Waffles Menu" },
      { property: "og:description", content: "Toppings at Wonder Waffles, Sivakasi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CategoryPage category={category} />,
});
