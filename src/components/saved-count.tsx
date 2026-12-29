"use client";

import { useSavedItems } from "@/components/saved-items-provider";
import { formatPrice } from "@/lib/utils";

export function SavedCount() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span className="font-medium text-foreground">{items.length} saved</span>
      {items.length > 0 && (
        <>
          <span>· {formatPrice(total)}</span>
          <button
            type="button"
            onClick={clear}
            className="text-xs underline hover:text-foreground"
          >
            clear
          </button>
        </>
      )}
    </div>
  );
}
