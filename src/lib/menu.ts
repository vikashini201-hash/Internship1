import catWaffles from "@/assets/cat-waffles.jpg.asset.json";
import catPancakes from "@/assets/cat-pancakes.jpg.asset.json";
import catToppings from "@/assets/cat-toppings.jpg.asset.json";
import catChillers from "@/assets/cat-chillers.jpg.asset.json";
import catShakes from "@/assets/cat-shakes.jpg.asset.json";
import secFruity from "@/assets/sec-fruity.jpg.asset.json";
import secButtery from "@/assets/sec-buttery.jpg.asset.json";
import secUnique from "@/assets/sec-unique.jpg.asset.json";
import secBelgian from "@/assets/sec-belgian.jpg.asset.json";
import secBubbles from "@/assets/sec-bubbles.jpg.asset.json";
import secSundae from "@/assets/sec-sundae.jpg.asset.json";

export type Price = { label?: string; amount: number };
export type MenuItem = { name: string; prices: Price[] };
export type Base = { name: string; extra?: number };
export type Section = {
  title: string;
  image?: string;
  imageAlt?: string;
  columns?: [string, string];
  items: MenuItem[];
};
export type Category = {
  slug: string;
  path: "/waffles" | "/mini-pancakes" | "/toppings" | "/thick-shakes" | "/chillers";
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  bases?: Base[];
  sections: Section[];
};

const one = (name: string, amount: number): MenuItem => ({ name, prices: [{ amount }] });
const two = (name: string, a: number, b: number, labels: [string, string]): MenuItem => ({
  name,
  prices: [
    { label: labels[0], amount: a },
    { label: labels[1], amount: b },
  ],
});

const bases: Base[] = [{ name: "Vanilla" }, { name: "Red Velvet", extra: 20 }, { name: "Brownie", extra: 20 }];
const ML: [string, string] = ["Medium", "Large"];
const BP: [string, string] = ["Bowl", "Plate"];
const MB: [string, string] = ["Medium", "Big"];

export const categories: Category[] = [
  {
    slug: "waffles",
    path: "/waffles",
    name: "Waffles",
    tagline: "Classic, vintage & Belgian waffles",
    image: catWaffles.url,
    imageAlt: "Waffle drizzled with dark and white chocolate on a teal rimmed plate",
    bases,
    sections: [
      {
        title: "Choco Classic Flavours",
        image: catWaffles.url,
        imageAlt: "Chocolate drizzled waffle with chocolate chips",
        items: [
          one("Silky Milky Choco", 129), one("Wonder White Choco", 129), one("Dark Choco", 139),
          one("Black & White", 149), one("Choco Butterscotch", 149), one("Triple Choco", 159),
          one("Death by Choco", 159),
        ],
      },
      {
        title: "Fruity Flavours",
        image: secFruity.url,
        imageAlt: "Waffle topped with strawberry, mango and pineapple",
        items: [one("Strawberry", 139), one("Blueberry", 139), one("Mango", 139), one("Pineapple", 139), one("Citric", 139)],
      },
      {
        title: "Buttery Flavours",
        image: secButtery.url,
        imageAlt: "Golden waffle with butter and maple syrup pour",
        items: [one("Honey & Butter", 119), one("Maple Butter", 119), one("Cashew & Butter", 169)],
      },
      {
        title: "Unique Flavours",
        image: secUnique.url,
        imageAlt: "Waffle with cookie crumbles, caramel and pistachio",
        items: [
          one("Cookie Cream", 149), one("Caramel", 149), one("Almond Crunch", 149), one("Bubble Gum", 149),
          one("Strawberry Surprise", 149), one("Blueberry Cream", 149), one("Coffee Break", 149),
          one("Brownie Cream", 159), one("Redvelvet Cheese Cream", 159), one("Naughty Nutella", 159),
          one("Biscoff", 159), one("Kitkat Crunches", 169), one("Cotton Candy Spread", 169),
          one("Pistachio Rasamalai Spread", 169), one("Kunafa Cream", 169), one("Malai Cream", 169),
        ],
      },
      {
        title: "Belgiam Waffles",
        image: secBelgian.url,
        imageAlt: "Large Belgian waffle with chocolate spread, biscuit crumble and berries",
        columns: ML,
        items: [
          two("Lotus Crunch", 319, 419, ML), two("Nutty Nutella", 319, 419, ML), two("Strawberry Secret", 339, 439, ML),
          two("Blueberry Burst", 339, 439, ML), two("Choco Heaven", 339, 439, ML),
        ],
      },
      {
        title: "Bowl of Bubbles",
        image: secBubbles.url,
        imageAlt: "Bubble waffle pieces in a bowl with chocolate spread and berries",
        columns: BP,
        items: [
          two("Biscoff Bubbles", 219, 299, BP), two("Nutellia", 219, 299, BP),
          two("Blast Berries", 249, 349, BP), two("Choco Delight", 249, 349, BP),
        ],
      },
      {
        title: "Waffle Sundaes",
        image: secSundae.url,
        imageAlt: "Waffle sundae in a tall glass with ice cream scoops and chocolate sauce",
        items: [one("Caramalized", 149), one("Plain Vanilla", 149), one("Creamy Chocolate", 249), one("Better Berry", 249)],
      },
    ],
  },
  {
    slug: "mini-pancakes",
    path: "/mini-pancakes",
    name: "Mini Pancakes",
    tagline: "Fluffy bite-sized pancakes",
    image: catPancakes.url,
    imageAlt: "Bowl of mini pancakes with chocolate sauce and whipped cream",
    bases,
    sections: [
      {
        title: "Mini Pancakes",
        items: [
          one("Honey Butter", 109), one("Maple Syrup", 109), one("Silky Milky Choco", 109), one("Wonder White Choco", 109),
          one("Dark Choco", 119), one("Death by Choco", 119), one("Black & White", 119), one("Triple Choco", 129),
          one("Butterscotch Sauce", 129), one("Caramel Sauce", 129), one("Strawberry Sauce", 139), one("Pistachio", 139),
          one("Red Velvet Sauce", 139), one("Malai Sauce", 139),
        ],
      },
    ],
  },
  {
    slug: "toppings",
    path: "/toppings",
    name: "Toppings",
    tagline: "Finish your dessert your way",
    image: catToppings.url,
    imageAlt: "Bowls of dessert toppings including chocolate chips, sprinkles and almond slices",
    sections: [
      {
        title: "Toppings",
        items: [
          one("Milk Choco Chips", 25), one("White Choco Chips", 25), one("Choco Sprinckels", 25),
          one("Rainbow Sprinckels", 30), one("Dark Choco Chips", 30), one("Extra Cream", 30),
          one("Biscoff Crumbles", 30), one("Nutella", 30), one("Red Velvet Crumbles", 30),
          one("Brownie Crumbles", 30), one("Scoop of Vanilla", 35), one("Almond Slice", 35),
          one("Scoop of Chocolate", 55),
        ],
      },
    ],
  },
  {
    slug: "thick-shakes",
    path: "/thick-shakes",
    name: "Thick Shake",
    tagline: "Thick, loaded and chilled",
    image: catShakes.url,
    imageAlt: "Two loaded chocolate thick shakes in mason jars",
    sections: [
      {
        title: "Thick Shake",
        columns: MB,
        items: [
          two("Milk Choco", 149, 219, MB), two("Wonder White", 149, 219, MB), two("Death by Choco", 169, 249, MB),
          two("Pink Berry Blast", 169, 249, MB), two("Blue Berry Blast", 169, 249, MB), two("Mango Mania", 169, 249, MB),
          two("Pineapple", 169, 249, MB), two("Waffle Shake", 179, 269, MB), two("Chocolate Overloaded", 179, 269, MB),
          two("Biscoff", 189, 299, MB), two("Naughty Nutella", 189, 299, MB), two("Salted Caramel", 189, 299, MB),
          two("Peanut Candy", 189, 299, MB), two("Fresh Berry", 189, 299, MB),
        ],
      },
    ],
  },
  {
    slug: "chillers",
    path: "/chillers",
    name: "Chillers",
    tagline: "Refreshing iced coolers",
    image: catChillers.url,
    imageAlt: "Four colourful iced chillers with mint and citrus slices",
    sections: [
      {
        title: "Chillers",
        items: [one("Blossom Berry", 199), one("Red Mellon", 199), one("Mitty Mint", 199), one("Sour Apple", 199), one("Blue Curaco", 199)],
      },
    ],
  },
];

export function getCategory(slug: string): Category {
  const c = categories.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown category ${slug}`);
  return c;
}

export const site = {
  name: "Wonder Waffles",
  tagline: ["Sweet..", "Rich..", "Satisfying.."],
  phone: "+91 83008 30201",
  phoneHref: "tel:+918300830201",
  whatsappDigits: "918300830201",
  addressLines: ["131, South Car Street,", "Opp to Meenakshi Fan House,", "Sivakasi - 626 123."],
  taxNote: "* incl. of all taxes",
  vegNote: "100% Veg",
};
