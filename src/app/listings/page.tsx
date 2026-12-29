import type { Metadata } from "next";
import { ListingBrowser } from "@/components/listing-browser";
import { listings } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Browse listings",
};

export default function ListingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Browse listings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Filter by category, search by keyword, or save items for later.
        </p>
      </div>
      <ListingBrowser listings={listings} />
    </div>
  );
}
