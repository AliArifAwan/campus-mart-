import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <article className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">About CampusMart</h1>
      <p className="leading-relaxed text-muted-foreground">
        CampusMart is a marketplace where university students buy and sell
        second-hand textbooks, calculators, electronics, furniture, and
        stationery directly on campus.
      </p>
      <p className="leading-relaxed text-muted-foreground">
        Built step-by-step across CS554 Advanced Web Technologies using Next.js
        App Router, React 19 hooks and Actions, TypeScript, Tailwind CSS v4, and
        shadcn/ui-style components.
      </p>
      <div className="pt-2">
        <Link href="/listings" className={buttonVariants({ size: "sm" })}>
          Start browsing
        </Link>
      </div>
    </article>
  );
}
