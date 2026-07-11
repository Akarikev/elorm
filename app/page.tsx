import Image from "next/image";
import { Link } from "next-view-transitions";
import {
  categoryIcons,
  SectionHeading,
  SectionLabel,
  sectionIcons,
} from "@/components/section-label";
import { WorkItem } from "@/components/work-item";
import { PageLinks } from "@/components/page-links";
import { getSortedBlog } from "@/lib/articles";
import { siteLinks } from "@/lib/links";
import { categoryOrder, workByCategory } from "@/lib/work";

export default async function Home() {
  const blogs = await getSortedBlog();

  return (
    <div className="min-h-screen text-foreground">
      <main className="site-container py-8 md:py-10">
        <section id="top" className="space-y-3 mb-10 md:mb-12">
          <h1 className="flex items-center gap-2 text-xl md:text-2xl font-medium">
            <span>Hi, I&apos;m Elorm</span>
            <Image
              src="/icon.png"
              alt=""
              width={22}
              height={22}
              className="inline-block rounded-sm opacity-90"
              aria-hidden
            />
          </h1>

          <div className="body-copy space-y-2">
            <p>
              I&apos;m a <strong>software engineer</strong> from{" "}
              <strong>Ghana</strong>, <em>currently building</em>{" "}
              <strong>enterprise-grade AI solutions for African languages</strong>{" "}
              at{" "}
              <a
                href="https://africanlanguageslab.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors"
              >
                All Labs
              </a>
              .
            </p>
            <p>
              I build{" "}
              <strong>accessible, pixel-perfect web experiences</strong> and enjoy{" "}
              <em>spinning up side projects to scratch oddly specific itches</em>.
            </p>
            <p>
              My journey has been defined by <em>curiosity</em>:{" "}
              <strong>UI/UX design</strong>, <strong>music production</strong>,
              and <em>anything that looks cool enough to figure out</em>.
            </p>
            <p className="text-foreground">
              If you want to <em>talk shop or collaborate</em>,{" "}
              <strong>reach out</strong>.
            </p>
          </div>
        </section>

        <section id="work" className="mb-10 md:mb-12">
          <div className="space-y-1 mb-5">
            <SectionHeading icon={sectionIcons.work}>Selected Work</SectionHeading>
            <p className="body-copy text-foreground/75">
              A few <em>side projects and experiments</em> you can check out.
            </p>
          </div>

          <div className="space-y-7">
            {categoryOrder.map((category) => {
              const items = workByCategory[category];
              if (!items?.length) return null;

              return (
                <div key={category}>
                  <SectionLabel icon={categoryIcons[category]}>
                    {category}
                  </SectionLabel>
                  <div>
                    {items.map((item) => (
                      <WorkItem key={item.id} {...item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {blogs.length > 0 && (
          <section id="writing" className="mb-10 md:mb-12 space-y-3">
            <SectionHeading icon={sectionIcons.writing}>Writing</SectionHeading>
            <div className="flex flex-col gap-1.5">
              {blogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.id}`}
                  className="body-copy text-foreground/75 hover:text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground transition-colors w-fit"
                >
                  {post.title}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="links" className="space-y-3 pt-4 border-t border-border/40">
          <SectionHeading icon={sectionIcons.elsewhere}>Elsewhere</SectionHeading>
          <PageLinks links={siteLinks} />
        </section>
      </main>
    </div>
  );
}
