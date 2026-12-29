import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Laptop, Armchair, PenTool } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SaveButton } from "@/components/save-button";
import { getListing } from "@/lib/mock-data";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const listing = getListing(id);
  return {
    title: listing?.title ?? "Listing not found",
    description: listing?.description,
  };
}

function DetailIcon({ slug }: { slug: string }) {
  const cls = "h-24 w-24 text-primary/70";
  switch (slug) {
    case "books":
      return <BookOpen className={cls} aria-hidden />;
    case "electronics":
      return <Laptop className={cls} aria-hidden />;
    case "furniture":
      return <Armchair className={cls} aria-hidden />;
    default:
      return <PenTool className={cls} aria-hidden />;
  }
}

export default async function ListingPage({ params }: Props) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) notFound();

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>{" "}
        /{" "}
        <Link
          href={`/categories/${listing.category.slug}`}
          className="hover:text-foreground"
        >
          {listing.category.name}
        </Link>{" "}
        / <span className="text-foreground">{listing.title}</span>
      </nav>

      <article className="grid gap-8 md:grid-cols-2">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted shadow-sm md:aspect-square">
          {listing.imageUrl ? (
            <img
              src={listing.imageUrl}
              alt={listing.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <DetailIcon slug={listing.category.slug} />
          )}
        </div>

        <div className="flex flex-col justify-center space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge>{listing.category.name}</Badge>
            <Badge variant="secondary">
              {CONDITION_LABELS[listing.condition]}
            </Badge>
            {listing.featured && (
              <Badge className="bg-amber-400 text-black">Featured</Badge>
            )}
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {listing.title}
          </h1>
          <p className="text-3xl font-extrabold text-primary">
            {formatPrice(listing.price)}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {listing.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <SaveButton listing={listing} />
            <Link
              href="/listings"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to all listings
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
