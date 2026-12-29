import type { Metadata } from "next";
import { SellForm } from "@/components/sell-form";

export const metadata: Metadata = {
  title: "Sell an item",
};

export default function NewListingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sell an item</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Fill out the details below and watch your listing preview update live.
        </p>
      </div>
      <SellForm />
    </div>
  );
}
