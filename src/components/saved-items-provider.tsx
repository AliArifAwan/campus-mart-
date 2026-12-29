"use client";

import { createContext, use, useEffect, useReducer, useState } from "react";
import type { ListingCardData } from "@/components/listing-card";

type State = { items: ListingCardData[] };

type Action =
  | { type: "toggle"; listing: ListingCardData }
  | { type: "clear" }
  | { type: "hydrate"; items: ListingCardData[] };

function savedReducer(state: State, action: Action): State {
  switch (action.type) {
    case "toggle": {
      const exists = state.items.some((i) => i.id === action.listing.id);
      return {
        items: exists
          ? state.items.filter((i) => i.id !== action.listing.id)
          : [...state.items, action.listing],
      };
    }
    case "clear":
      return { items: [] };
    case "hydrate":
      return { items: action.items };
  }
}

type SavedItemsContextValue = {
  items: ListingCardData[];
  isSaved: (id: string) => boolean;
  toggle: (listing: ListingCardData) => void;
  clear: () => void;
};

const SavedItemsContext = createContext<SavedItemsContextValue | null>(null);
const STORAGE_KEY = "campusmart:saved";

export function SavedItemsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(savedReducer, { items: [] });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        dispatch({ type: "hydrate", items: JSON.parse(raw) as ListingCardData[] });
      }
    } catch {
      // ignore invalid JSON
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items, hydrated]);

  const value: SavedItemsContextValue = {
    items: state.items,
    isSaved: (id) => state.items.some((i) => i.id === id),
    toggle: (listing) => dispatch({ type: "toggle", listing }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <SavedItemsContext value={value}>{children}</SavedItemsContext>;
}

export function useSavedItems() {
  const ctx = use(SavedItemsContext);
  if (!ctx) {
    throw new Error("useSavedItems must be used inside <SavedItemsProvider>");
  }
  return ctx;
}
