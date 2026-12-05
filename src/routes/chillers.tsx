import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import { getCategory } from "@/lib/menu";

const category = getCategory("chillers");

export const Route = createFileRoute("/chillers")({
  head: () => ({
    meta: [
      { title: "Chillers — Wonder Waffles Menu" },
      { name: "description", content: "Chillers at Wonder Waffles, Sivakasi. View items & prices." },
      { property: "og:title", content: "Chillers — Wonder Waffles Menu" },
      { property: "og:description", content: "Chillers at Wonder Waffles, Sivakasi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CategoryPage category={category} />,
});
