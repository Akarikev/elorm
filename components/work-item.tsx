import type { WorkItem } from "@/lib/work";

const accessMailto = (name: string) =>
  `mailto:princeelorm17@gmail.com?subject=${encodeURIComponent(`Access request for ${name}`)}&body=${encodeURIComponent(`Hi Elorm,\n\nI'd like to request access to ${name}.\n\nThanks!`)}`;

export function WorkItem({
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
      <p className="body-copy text-foreground/70">{description}</p>
    </article>
  );
}
