import type { ReactNode } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type Section = {
  id: string;
  title: string;
  body: ReactNode;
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
    <main className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 md:py-20">
      <h1 className="max-w-3xl text-balance text-4xl font-medium tracking-tight md:text-6xl">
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
        <div className="mt-14 max-w-4xl divide-y border-y">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              tabIndex={-1}
              className="grid scroll-mt-8 gap-3 py-7 sm:grid-cols-[1fr_1.7fr]"
            >
              <h2 className="text-xl font-medium tracking-tight">
                {section.title}
              </h2>
              <div className="leading-relaxed text-muted-foreground">
                <div>{section.body}</div>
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
