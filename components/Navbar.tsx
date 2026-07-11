"use client";

import { Link } from "next-view-transitions";
import { ModeToggle } from "@/components/ui/theme-toggler";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-2xl px-6">
        <div className="flex h-14 items-center justify-between border-b border-border/40">
          <Link
            href="/"
            className="font-serif text-lg font-medium tracking-tight hover:opacity-70 transition-opacity"
          >
            elorm
          </Link>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
