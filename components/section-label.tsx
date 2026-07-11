import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Globe,
  Image,
  Layers,
  Monitor,
  PenLine,
  Brain,
  Wrench,
} from "lucide-react";
import type { WorkCategory } from "@/lib/work";

export const categoryIcons: Record<WorkCategory, LucideIcon> = {
  Gallery: Image,
  "Linux Desktop": Monitor,
  "Developer Tools": Wrench,
  "Web Applications": Globe,
  "AI Experiments": Brain,
};

export const sectionIcons = {
  work: Layers,
  writing: PenLine,
  elsewhere: Compass,
} as const;

export function SectionLabel({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 mb-1 text-foreground/45">
      <Icon className="h-3 w-3 shrink-0 stroke-[1.5]" aria-hidden="true" />
      <span className="text-xs font-mono tracking-normal">{children}</span>
    </div>
  );
}

export function SectionHeading({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <h2 className="flex items-center gap-2 text-lg md:text-xl font-medium">
      <Icon
        className="h-3.5 w-3.5 shrink-0 stroke-[1.5] text-foreground/40"
        aria-hidden="true"
      />
      <span>{children}</span>
    </h2>
  );
}
