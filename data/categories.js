const defaultSizes = [
  { label: "Small", price: "₹50–₹100" },
  { label: "Medium", price: "₹150–₹200" },
  { label: "Large", price: "₹200–₹300" },
];

export const categories = [
  {
    slug: "flowers",
    emoji: "🌸",
    name: "Flowers",
    image: "/images/category-flowers.svg",
    description:
      "Roses, sunflowers, lilies and tulips — the kind that never wilt and never need watering.",
    sizes: defaultSizes,
  },
  {
    slug: "gajra",
    emoji: "🌿",
    name: "Gajra & Hair Accessories",
    image: "/images/category-gajra.svg",
    description:
      "Gajra, rose clips, hairpins and scrunchies, crocheted soft enough for everyday wear.",
    sizes: defaultSizes,
  },
  {
    slug: "creatures",
    emoji: "🐾",
    name: "Little Creatures",
    image: "/images/category-creatures.svg",
    description:
      "Dogs, cats, dinosaurs and unicorns — little amigurumi friends made one loop at a time.",
    sizes: defaultSizes,
  },
  {
    slug: "bookmarks",
    emoji: "📖",
    name: "Bookmarks",
    image: "/images/category-bookmarks.svg",
    description:
      "Floral bookmarks, strawberry tags, and little holders for your pens and specs.",
    sizes: defaultSizes,
  },
  {
    slug: "bouquets",
    emoji: "💐",
    name: "Bouquets & Pot Arrangements",
    image: "/images/category-bouquets.svg",
    description:
      "A whole bouquet or a little potted arrangement — for a table that could use some colour.",
    sizes: defaultSizes,
  },
];
