import { AITools, devTools, featuredContent } from "@/lib/projects";
import { Link } from "next-view-transitions";
import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects-layout";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects by Prince Elorm",
  description:
    "Explore projects by Prince Elorm including elorm/ui, CineMatch, PocketSignal, Quickity, Bonsai, and more.",
};

export default function page() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <main className="container mx-auto px-6 md:px-24 lg:px-32 py-20 md:py-24">
        {/* Header Section */}
        <div className="space-y-4 mb-14 animate-fade-in">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-foreground">
              Projects<span className="text-primary">.</span>
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              A minimal index of web apps, dev tools, and AI experiments.
            </p>
        </div>

        {/* Web Applications */}
        <ProjectsSection 
            title="Web Applications" 
            projects={featuredContent} 
            iconName="globe" 
        />

        {/* Developer Tools */}
        <ProjectsSection 
            title="Developer Tools" 
            projects={devTools} 
            iconName="code" 
        />

        {/* AI Experiments */}
        <ProjectsSection 
            title="AI Experiments" 
            projects={AITools} 
            iconName="bot" 
        />

        {/* GitHub CTA */}
        <section className="py-10 border-t border-border/40 text-center">
             <Link
                href="https://github.com/Akarikev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-medium hover:underline underline-offset-4 decoration-1 transition-all"
            >
                More on GitHub <ExternalLink className="h-5 w-5" />
            </Link>
        </section>
      </main>
    </div>
  );
}


