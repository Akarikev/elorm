import type { ReactNode } from "react";
import type { WorkItem } from "@/lib/work";

const descriptionOverrides: Partial<Record<number, ReactNode>> = {
  1: (
    <>
      A gallery for <em>sharing and discovering loops</em>.
    </>
  ),
  2: (
    <>
      A <em>practical directory</em> of <strong>copy-paste AI prompts</strong> for{" "}
      <strong>coding agents</strong>, <strong>engineering workflows</strong>,
      and tools that help you <em>ship faster</em>.
    </>
  ),
  3: (
    <>
      A Linux tray app to see <em>every dev server running on localhost</em> — open
      URLs, inspect process stats, and kill servers safely.
    </>
  ),
};

const accessMailto = (name: string) =>
  `mailto:princeelorm17@gmail.com?subject=${encodeURIComponent(`Access request for ${name}`)}&body=${encodeURIComponent(`Hi Elorm,\n\nI'd like to request access to ${name}.\n\nThanks!`)}`;

export function WorkItem({
  id,
  name,
  url,
  description,
  year,
  accessOnly,
}: WorkItem) {
  const titleClassName =
    "text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors";

  return (
    <article className="py-3 border-t border-border/40 first:border-t-0 first:pt-0 space-y-1">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-medium">
          {accessOnly ? (
            <a href={accessMailto(name)} className={titleClassName}>
              {name}
            </a>
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={titleClassName}
            >
              {name}
            </a>
          )}
        </h3>
        {year && (
          <span className="text-sm font-mono tabular-nums text-foreground/45 shrink-0">
            {year}
          </span>
        )}
      </div>
      <p className="body-copy text-foreground/70">
        {descriptionOverrides[id] ?? description}
      </p>
    </article>
  );
}
