"use client";
import { useState } from "react";
import Image from "next/image";
import { MonitorPlay, ShoppingCart, Star } from "lucide-react";
import products from "../../../utils/products.js";
import { cn } from "../../../utils/cn";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { PageHero } from "../../components/ui/PageHero";
import { Section } from "../../components/ui/Section";
import CategoryManager from "./CategoryManager";

// Categories - can easily be updated when needed
const categories = ["All", "Ceramic Maintenance", "Equipment", "Exterior", "Interior", "Wheels", "Glass", "As Seen On Our Channel"];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "priceAsc", label: "Price: low to high" },
  { value: "priceDesc", label: "Price: high to low" }
];

type Product = {
  name: string;
  price: number;
  category: string[];
  rating: number | string;
  description: string;
  featured: boolean;
  image: string;
  link: string;
  video?: string;
};

export default function ProductsPage({ initialCategory }: { initialCategory?: string }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory && categories.includes(initialCategory) ? initialCategory : "All");
  const [sortOption, setSortOption] = useState("featured");

  const filteredProducts = (products as Product[]).filter((product) => selectedCategory === "All" || product.category.includes(selectedCategory));

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "featured") return a.featured === b.featured ? 0 : a.featured ? -1 : 1;
    if (sortOption === "priceAsc") return a.price - b.price;
    if (sortOption === "priceDesc") return b.price - a.price;
    return 0;
  });

  return (
    <div className="bg-page text-ink">
      <PageHero
        eyebrow="Products"
        title="Products we use and recommend"
        lead="The products and equipment we use, and what we recommend to keep your car as clean as the day you picked it up. We're still adding to this list, so check back for more products, tips and guides."
        image="/assets/images/showcase/worktruckSunrise.jpg"
        alt="Our work truck at sunrise"
        actions={null}
      />

      <Section className="border-t-0">
        <h2 className="sr-only">Products</h2>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const on = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    on ? "border-accent bg-accent text-on-accent" : "border-line-strong text-zinc-200 hover:border-zinc-500 hover:text-ink"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-3 text-sm text-muted">
            Sort by
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="min-h-11 rounded-lg border border-line-strong bg-page px-3 font-semibold text-ink outline-none focus:border-accent"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {sortedProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-panel-line bg-panel p-8 text-center">
            <p className="text-lg">No products in this category yet.</p>
            <Button variant="link" className="mt-4 inline-block" onClick={() => setSelectedCategory("All")}>
              View all products
            </Button>
          </div>
        )}
      </Section>

      <CategoryManager category={selectedCategory} />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const onAmazon = /amzn\.to|amazon\./.test(product.link);
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-panel-line bg-panel">
      <div className="relative h-52 bg-white">
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw" className="object-contain p-4" />
        {product.featured && (
          <Badge variant="featured" className="absolute left-3 top-3">
            Featured
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-bold leading-snug">{product.name}</h3>
          <p className="shrink-0 text-lg font-extrabold">${product.price}</p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {typeof product.rating === "number" && (
            <span className="mr-1 flex items-center gap-1 text-sm font-semibold text-zinc-200">
              <Star aria-hidden="true" size={15} className="fill-accent text-accent" />
              {product.rating.toFixed(1)}
            </span>
          )}
          {product.category.map((cat) => (
            <Badge key={cat}>{cat}</Badge>
          ))}
        </div>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{product.description}</p>
        <div className="mt-5 flex flex-col gap-3">
          <Button href={product.link}>
            <ShoppingCart aria-hidden="true" size={18} />
            {onAmazon ? "View on Amazon" : "View product"}
          </Button>
          {product.video && (
            <Button href={product.video} variant="secondary">
              <MonitorPlay aria-hidden="true" size={18} />
              Watch on YouTube
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
