"use client";

import Link from "next/link";
import { useSavedItems } from "@/components/saved-items-provider";
import { ListingCard } from "@/components/listing-card";
import { SaveButton } from "@/components/save-button";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export function SavedList() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, i) => sum + i.price, 0);

  if (items.length === 0) {
    return (
      <div className="space-y-4 rounded-xl border border-dashed border-border py-16 text-center">
        <p className="text-lg font-medium">Nothing saved yet</p>
        <p className="text-sm text-muted-foreground">
          Browse listings and click Save to keep track of items you like.
        </p>
        <Link href="/listings" className={buttonVariants({ size: "sm" })}>
          Browse listings
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4">
        <p className="text-sm">
          <span className="font-semibold">{items.length} saved</span> · Total:{" "}
          <span className="font-bold text-primary">{formatPrice(total)}</span>
        </p>
        <button
          type="button"
          onClick={clear}
          className="text-sm text-muted-foreground underline hover:text-foreground"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="space-y-2.5">
            <ListingCard listing={item} />
            <div className="flex justify-end">
              <SaveButton listing={item} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
