import Link from "next/link";
import { ShoppingBag, Plus } from "lucide-react";
import { NavLink } from "@/components/nav-link";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/listings", label: "Browse" },
  { href: "/saved", label: "Saved" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4"
        aria-label="Main"
      >
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <ShoppingBag className="h-5 w-5 text-primary" aria-hidden />
          <span>CampusMart</span>
        </Link>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <NavLink href={l.href}>{l.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/listings/new" className={buttonVariants({ size: "sm" })}>
            <Plus className="h-4 w-4" aria-hidden />
            Sell item
          </Link>
        </div>
      </nav>
    </header>
  );
}
