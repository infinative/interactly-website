import Link from "next/link";
import { ArrowUpRight, Layers2 } from "lucide-react";
import { demoLink, menuEntries, menus } from "@/components/site-nav/content";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-[#f6f8f7]">
      <nav
        aria-label="Footer navigation"
        className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-6 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:py-16"
      >
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight"
            aria-label="Interactly home"
          >
            <Layers2 size={24} aria-hidden="true" /> Interactly
          </Link>
          <div className="mt-4">
            <Link
              href={demoLink.href}
              className="inline-flex items-center gap-1 text-sm hover:underline"
            >
              {demoLink.title} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
        {menus.map((menu) => (
          <div key={menu.id}>
            <h2 className="font-semibold">{menu.title}</h2>
            <ul className="mt-4 grid gap-2.5">
              {menuEntries[menu.id].map((entry) => (
                <li key={entry.href}>
                  <Link
                    href={entry.href}
                    className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
}
