"use client";

import { useEffect, useState } from "react";
import { Link } from "next-view-transitions";
import { ModeToggle } from "@/components/ui/theme-toggler";
import type { SiteLink } from "@/lib/links";

export function PageLinks({ links }: { links: SiteLink[] }) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-[0.9375rem] tracking-normal">
        {links.map((link) =>
          link.external ? (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/75 hover:text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors"
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/75 hover:text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors"
            >
              {link.label}
            </Link>
          )
        )}
      </div>

      <div className="flex items-center justify-between pt-2 text-sm text-foreground/45">
        <p>© {year ?? "…"} elorm · ghana</p>
        <ModeToggle />
      </div>
    </div>
  );
}
