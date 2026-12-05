import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import { getCategory } from "@/lib/menu";

const category = getCategory("waffles");

export const Route = createFileRoute("/waffles")({
  head: () => ({
    meta: [
      { title: "Waffles — Wonder Waffles Menu" },
      { name: "description", content: "Waffles at Wonder Waffles, Sivakasi. View items & prices." },
      { property: "og:title", content: "Waffles — Wonder Waffles Menu" },
      { property: "og:description", content: "Waffles at Wonder Waffles, Sivakasi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CategoryPage category={category} />,
});
