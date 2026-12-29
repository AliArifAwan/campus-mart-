"use client";

import { useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";
import { SearchBox } from "@/components/search-box";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { categories, type Listing } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function ListingBrowser({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [selectedCategory, setSelectedCategory] = useLocalStorage(
    "campusmart:category",
    "All"
  );

  const filtered = listings.filter((l) => {
    const matchesCategory =
      selectedCategory === "All" || l.category.slug === selectedCategory;
    const matchesQuery = l.title
      .toLowerCase()
      .includes(debouncedQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const isSearching = query !== debouncedQuery;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBox value={query} onChange={setQuery} />
        <SavedCount />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
            selectedCategory === "All"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              selectedCategory === cat.slug
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {cat.name}
          </button>
        ))}
        {isSearching && (
          <span className="ml-auto text-xs text-muted-foreground">Searching...</span>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border py-12 text-center text-muted-foreground">
          No listings match &ldquo;{debouncedQuery}&rdquo;.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((listing) => (
            <div key={listing.id} className="space-y-2.5">
              <ListingCard listing={listing} />
              <div className="flex justify-end">
                <SaveButton listing={listing} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
