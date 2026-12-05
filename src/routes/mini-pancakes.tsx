import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import { getCategory } from "@/lib/menu";

const category = getCategory("mini-pancakes");

export const Route = createFileRoute("/mini-pancakes")({
  head: () => ({
    meta: [
      { title: "Mini Pancakes — Wonder Waffles Menu" },
      { name: "description", content: "Mini Pancakes at Wonder Waffles, Sivakasi. View items & prices." },
      { property: "og:title", content: "Mini Pancakes — Wonder Waffles Menu" },
      { property: "og:description", content: "Mini Pancakes at Wonder Waffles, Sivakasi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CategoryPage category={category} />,
});
