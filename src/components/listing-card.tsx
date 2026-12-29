import Link from "next/link";
import { BookOpen, Laptop, Armchair, PenTool } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";
import type { Listing } from "@/lib/mock-data";

export type ListingCardData = Pick<
  Listing,
  "id" | "title" | "price" | "condition" | "imageUrl" | "featured" | "category"
>;

function CategoryIcon({ slug }: { slug: string }) {
  const iconClass = "h-12 w-12 text-primary/70 transition-transform duration-300 group-hover:scale-110";
  switch (slug) {
    case "books":
      return <BookOpen className={iconClass} aria-hidden />;
    case "electronics":
      return <Laptop className={iconClass} aria-hidden />;
    case "furniture":
      return <Armchair className={iconClass} aria-hidden />;
    default:
      return <PenTool className={iconClass} aria-hidden />;
  }
}

export function ListingCard({ listing }: { listing: ListingCardData }) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/listings/${listing.id}`} className="block">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-muted">
          {listing.imageUrl ? (
            <img
              src={listing.imageUrl}
              alt={listing.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <CategoryIcon slug={listing.category.slug} />
          )}
          {listing.featured && (
            <Badge className="absolute left-2.5 top-2.5 bg-amber-400 text-black shadow-sm">
              Featured
            </Badge>
          )}
        </div>
        <div className="space-y-1.5 p-4">
          <h3 className="line-clamp-1 font-semibold transition-colors group-hover:text-primary">
            {listing.title}
          </h3>
          <p className="text-lg font-bold text-primary">{formatPrice(listing.price)}</p>
          <p className="text-xs text-muted-foreground">
            {listing.category.name} · {CONDITION_LABELS[listing.condition]}
          </p>
        </div>
      </Link>
    </Card>
  );
}

export function ListingGrid({ listings }: { listings: ListingCardData[] }) {
  if (listings.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border py-12 text-center text-muted-foreground">
        No listings found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}
