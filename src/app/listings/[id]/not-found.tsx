import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function ListingNotFound() {
  return (
    <div className="space-y-4 py-20 text-center">
      <h1 className="text-3xl font-bold">This listing was sold or removed.</h1>
      <p className="text-muted-foreground">
        Check out other items currently available on CampusMart.
      </p>
      <Link href="/listings" className={buttonVariants({ size: "sm" })}>
        Browse listings
      </Link>
    </div>
  );
}
