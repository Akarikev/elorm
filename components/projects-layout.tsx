import { Globe, Code, Bot } from "lucide-react";
import { ProjectListItem } from "@/components/project-list-item";

const ICON_MAP = {
  globe: Globe,
  code: Code,
  bot: Bot,
};

export type IconName = keyof typeof ICON_MAP;

export function ProjectsSection({
  title,
  projects,
  iconName,
}: {
  title: string;
  projects: any[];
  iconName: IconName;
}) {
  const SectionIcon = ICON_MAP[iconName] || Globe;

  return (
    <section className="space-y-4 mb-14">
      <div className="flex items-center gap-2 border-b border-border/40 pb-3">
        <SectionIcon className="h-3.5 w-3.5 text-muted-foreground" />
        <h2 className="text-sm font-medium tracking-wide text-foreground">{title}</h2>
      </div>

      <div className="flex flex-col gap-1">
        {projects.map((project) => (
          <ProjectListItem key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}
