import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import { getCategory } from "@/lib/menu";

const category = getCategory("thick-shakes");

export const Route = createFileRoute("/thick-shakes")({
  head: () => ({
    meta: [
      { title: "Thick Shake — Wonder Waffles Menu" },
      { name: "description", content: "Thick Shake at Wonder Waffles, Sivakasi. View items & prices." },
      { property: "og:title", content: "Thick Shake — Wonder Waffles Menu" },
      { property: "og:description", content: "Thick Shake at Wonder Waffles, Sivakasi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CategoryPage category={category} />,
});
