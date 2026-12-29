import type { Metadata } from "next";
import { SavedList } from "@/components/saved-list";

export const metadata: Metadata = {
  title: "Saved items",
};

export default function SavedPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Saved items</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Items you bookmarked are stored locally in your browser.
        </p>
      </div>
      <SavedList />
    </div>
  );
}
