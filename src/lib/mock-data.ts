export type Condition = "NEW" | "LIKE_NEW" | "GOOD" | "FAIR";

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Listing = {
  id: string;
  title: string;
  description: string;
  price: number;
  condition: Condition;
  imageUrl: string | null;
  featured: boolean;
  createdAt: Date;
  category: Category;
};

export const categories: Category[] = [
  { id: "c1", name: "Books", slug: "books" },
  { id: "c2", name: "Electronics", slug: "electronics" },
  { id: "c3", name: "Furniture", slug: "furniture" },
  { id: "c4", name: "Stationery", slug: "stationery" },
];

const [books, electronics, furniture, stationery] = categories;

export const listings: Listing[] = [
  {
    id: "1",
    title: "Casio fx-991EX Calculator",
    description: "Works perfectly, comes with its cover. Essential for engineering and math exams.",
    price: 4500,
    condition: "GOOD",
    imageUrl: "/images/calculator.svg",
    featured: false,
    createdAt: new Date("2026-10-01"),
    category: electronics,
  },
  {
    id: "2",
    title: "Introduction to Algorithms (CLRS)",
    description: "3rd edition, minimal highlighting. Kept in great shape throughout the semester.",
    price: 3500,
    condition: "LIKE_NEW",
    imageUrl: "/images/clrs-book.svg",
    featured: true,
    createdAt: new Date("2026-10-02"),
    category: books,
  },
  {
    id: "3",
    title: "Logitech Wireless Mouse",
    description: "Used for one semester. Smooth tracking, USB receiver included.",
    price: 1800,
    condition: "GOOD",
    imageUrl: "/images/wireless-mouse.svg",
    featured: false,
    createdAt: new Date("2026-10-03"),
    category: electronics,
  },
  {
    id: "4",
    title: "Discrete Mathematics by Rosen",
    description: "7th edition, some notes in pencil that can be erased easily.",
    price: 2200,
    condition: "FAIR",
    imageUrl: "/images/discrete-math.svg",
    featured: false,
    createdAt: new Date("2026-10-03"),
    category: books,
  },
  {
    id: "5",
    title: "Study Table with Drawer",
    description: "Solid wood, pick up from Johar Town. Spacious surface for laptop and notebooks.",
    price: 6000,
    condition: "GOOD",
    imageUrl: "/images/study-table.svg",
    featured: true,
    createdAt: new Date("2026-10-04"),
    category: furniture,
  },
  {
    id: "6",
    title: "Geometry Box Set",
    description: "Complete set with compass, divider, and protractor.",
    price: 600,
    condition: "LIKE_NEW",
    imageUrl: "/images/geometry-box.svg",
    featured: false,
    createdAt: new Date("2026-10-05"),
    category: stationery,
  },
];

export function getListing(id: string) {
  return listings.find((l) => l.id === id);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getListingsByCategory(slug: string) {
  return listings.filter((l) => l.category.slug === slug);
}
