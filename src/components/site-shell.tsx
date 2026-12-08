"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Keep the shared site chrome around the agents page's pinned scroll scenes. */
export function SiteShell({
  children,
  navbar,
  footer,
}: {
  children: ReactNode;
  navbar: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const route = pathname.replace(/\/$/, "");
  if (route === "/platform/agents-of-care" || route === "/agents")
    return (
      <div className="flex h-svh min-h-0 flex-col overflow-hidden">
        <div className="relative z-50 shrink-0">{navbar}</div>
        <div
          data-agents-experience
          tabIndex={0}
          aria-label="Agents of Care experience"
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-none scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none]"
        >
          {children}
          {footer}
        </div>
      </div>
    );
  return (
    <>
      {navbar}
      {children}
      {footer}
    </>
  );
}
