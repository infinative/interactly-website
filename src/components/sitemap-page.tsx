import type { ReactNode } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type Section = {
  id: string;
  title: string;
  body: ReactNode;
  steps?: readonly string[];
  link?: { href: string; label: string };
};

type Props = {
  title: string;
  children: ReactNode;
  action?: { href: string; label: string };
  sections?: Section[];
};

export function SitemapPage({ title, children, action, sections = [] }: Props) {
  return (
    <main className="site-frame flex-1 py-(--section-space)">
      <h1 className="max-w-[24ch] text-balance text-[clamp(2.25rem,1.55rem+3vw,5rem)] leading-[1.06] font-medium tracking-tight">
        {title}
      </h1>
      <div className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
        {children}
      </div>
      {action && (
        <Link
          href={action.href}
          className={buttonVariants({ className: "mt-6" })}
        >
          {action.label}
        </Link>
      )}
      {sections.length > 0 && (
        <div className="mt-(--section-space) divide-y border-y">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              tabIndex={-1}
              className="grid scroll-mt-8 gap-x-[5%] gap-y-3 py-[clamp(1.25rem,3.5svh,2.75rem)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
            >
              <h2 className="text-xl font-medium tracking-tight">
                {section.title}
              </h2>
              <div className="max-w-prose leading-relaxed text-muted-foreground">
                <div>{section.body}</div>
                {section.steps && (
                  <ol className="mt-3 list-decimal space-y-1 ps-5 text-foreground">
                    {section.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                )}
                {section.link && (
                  <Link
                    href={section.link.href}
                    className="mt-2 inline-block text-sm font-medium text-foreground underline underline-offset-4"
                  >
                    {section.link.label}
                  </Link>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
