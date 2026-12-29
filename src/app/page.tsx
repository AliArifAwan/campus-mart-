import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ListingGrid } from "@/components/listing-card";
import { Section } from "@/components/section";
import { categories, listings } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const featured = [...listings]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 4);

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl px-6 py-20 text-center text-white shadow-lg">
        <img
          src="/images/hero-campus.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="mx-auto max-w-2xl space-y-5">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100 backdrop-blur">
            University Marketplace
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Buy &amp; sell on campus
          </h1>
          <p className="mx-auto max-w-xl text-base text-indigo-100 sm:text-lg">
            Textbooks, calculators, furniture and more from students, for students.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/listings"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white text-indigo-700 shadow-sm hover:bg-indigo-50"
              )}
            >
              Browse listings
            </Link>
            <Link
              href="/listings/new"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              )}
            >
              Sell an item
            </Link>
          </div>
        </div>
      </section>

      <Section title="Categories">
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="rounded-full border border-border bg-card px-5 py-2 text-sm font-medium shadow-xs transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Featured & latest">
        <ListingGrid listings={featured} />
      </Section>
    </div>
  );
}
