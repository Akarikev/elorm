"use client";

import { cn } from "@/lib/utils";
import { Link } from "next-view-transitions";
import {
  ArrowUpRight,
  Blocks,
  Briefcase,
  CircleDot,
  Film,
  KanbanSquare,
  LineChart,
  MessageSquare,
  Music2,
  Sparkles,
  TreePine,
  Wifi,
} from "lucide-react";

const ICON_MAP = {
  blocks: Blocks,
  briefcase: Briefcase,
  film: Film,
  kanban: KanbanSquare,
  "line-chart": LineChart,
  "message-square": MessageSquare,
  music: Music2,
  sparkles: Sparkles,
  "tree-pine": TreePine,
  wifi: Wifi,
};

type IconName = keyof typeof ICON_MAP;

export const StatusBadge = ({ isLive, isInDevelopment }: { isLive: boolean; isInDevelopment: boolean }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide",
      isInDevelopment
        ? "text-orange-600 dark:text-orange-300"
        : isLive
        ? "text-emerald-600 dark:text-emerald-400"
        : "text-amber-600 dark:text-amber-300"
    )}
  >
    <CircleDot
      className={cn(
        "h-2.5 w-2.5",
        isInDevelopment
          ? "fill-orange-500 text-orange-500"
          : isLive
          ? "fill-emerald-500 text-emerald-500"
          : "fill-amber-500 text-amber-500"
      )}
    />
    {isInDevelopment ? "In Dev" : isLive ? "Live" : "Inactive"}
  </span>
);

export const ProjectListItem = ({
  contentName,
  isLive,
  contentLink,
  contentDescription,
  icon,
}: {
  id: number;
  contentName: string;
  contentLink: string;
  contentDescription: string;
  isLive: boolean;
  icon?: IconName | string;
}) => {
  const isInDevelopment =
    contentName === "Tiny - Reminders" || contentName === "Tune Tribe" || contentName === "Kira chat";
  const ItemIcon = icon && icon in ICON_MAP ? ICON_MAP[icon as IconName] : null;

  const content = (
    <div className="flex items-center gap-3 w-full">
      <div className="h-7 w-7 shrink-0 rounded-md border border-border/60 bg-muted/40 flex items-center justify-center text-muted-foreground">
        {ItemIcon ? <ItemIcon className="h-3.5 w-3.5" /> : <span className="text-[10px] font-semibold">{contentName.charAt(0)}</span>}
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-[200px]">
          <h3
            aria-label={contentName}
            className="font-medium text-sm text-foreground truncate normal-case tracking-wide"
          >
            {contentName.toLowerCase()}
          </h3>
          <StatusBadge isLive={isLive} isInDevelopment={isInDevelopment} />
        </div>
        
        <p className="text-sm text-muted-foreground truncate flex-1 hidden md:block">
          {contentDescription}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[10px] text-muted-foreground font-mono hidden sm:block">
          {!isInDevelopment ? new URL(contentLink).hostname : "Request Access"}
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/50 group-hover:text-foreground transition-colors" />
      </div>
    </div>
  );

  const baseStyles = cn(
    "group flex items-center p-2.5 rounded-lg border border-transparent hover:border-border/50 hover:bg-muted/20 transition-all duration-200 w-full"
  );

  if (isInDevelopment) {
    return (
      <Link
        href={`mailto:princeelorm17@gmail.com?subject=Exclusive Access Request for ${contentName}&body=Hi Elorm,%0A%0AI would like to request exclusive access to ${contentName}.%0A%0AThanks!`}
        className={baseStyles}
      >
        {content}
      </Link>
    );
  }

  return (
    <Link
      href={contentLink}
      target="_blank"
      rel="noopener noreferrer"
      className={baseStyles}
    >
      {content}
    </Link>
  );
};
