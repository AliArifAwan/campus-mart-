"use client";

import { Heart } from "lucide-react";
import { useSavedItems } from "@/components/saved-items-provider";
import type { ListingCardData } from "@/components/listing-card";
import { cn } from "@/lib/utils";

export function SaveButton({ listing }: { listing: ListingCardData }) {
  const { isSaved, toggle } = useSavedItems();
  const saved = isSaved(listing.id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggle(listing)}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
        saved
          ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
          : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Heart className={cn("h-4 w-4", saved && "fill-current")} aria-hidden />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
