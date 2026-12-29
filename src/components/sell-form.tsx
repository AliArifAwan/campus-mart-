"use client";

import { useState } from "react";
import { ListingCard, type ListingCardData } from "@/components/listing-card";
import { Button } from "@/components/ui/button";
import { categories, type Condition } from "@/lib/mock-data";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";

export function SellForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [condition, setCondition] = useState<Condition>("GOOD");
  const [featured, setFeatured] = useState(false);
  const [drafts, setDrafts] = useState<ListingCardData[]>([]);

  const selectedCategory =
    categories.find((c) => c.id === categoryId) ?? categories[0];

  const preview: ListingCardData = {
    id: "preview",
    title: title || "Your item title",
    price,
    condition,
    imageUrl: null,
    featured,
    category: selectedCategory,
  };

  const titleTooShort = title.length > 0 && title.trim().length < 5;
  const isValid = title.trim().length >= 5 && price >= 50;
  const totalCost = featured ? 500 : 0;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid) return;

    const newDraft: ListingCardData = {
      ...preview,
      id: `draft-${Date.now()}`,
      title: title.trim(),
    };

    setDrafts((prev) => [newDraft, ...prev]);
    setTitle("");
    setPrice(0);
    setFeatured(false);
  }

  return (
    <div className="space-y-12">
      <div className="grid gap-8 md:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm"
        >
          <div className="space-y-1.5">
            <label htmlFor="sell-title" className="block text-sm font-medium">
              Item title
            </label>
            <input
              id="sell-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Casio fx-991EX Calculator"
              className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {titleTooShort && (
              <p className="text-xs text-red-600">
                Title must be at least 5 characters.
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="sell-price" className="block text-sm font-medium">
                Price (PKR)
              </label>
              <input
                id="sell-price"
                type="number"
                min={0}
                value={price || ""}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="e.g. 2500"
                className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="sell-category" className="block text-sm font-medium">
                Category
              </label>
              <select
                id="sell-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="sell-condition" className="block text-sm font-medium">
              Condition
            </label>
            <select
              id="sell-condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value as Condition)}
              className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {(Object.keys(CONDITION_LABELS) as Condition[]).map((key) => (
                <option key={key} value={key}>
                  {CONDITION_LABELS[key]}
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 rounded border-border accent-primary"
            />
            <span>Featured listing (+{formatPrice(500)})</span>
          </label>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm text-muted-foreground">
              Listing fee: <strong className="text-foreground">{formatPrice(totalCost)}</strong>
            </span>
            <Button type="submit" disabled={!isValid}>
              Publish draft
            </Button>
          </div>
        </form>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Live preview
          </h2>
          <div className="max-w-xs">
            <ListingCard listing={preview} />
          </div>
        </div>
      </div>

      {drafts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Your drafts ({drafts.length})</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {drafts.map((draft) => (
              <ListingCard key={draft.id} listing={draft} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
