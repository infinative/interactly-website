"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Menu from "@radix-ui/react-navigation-menu";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import {
  menuEntries,
  payerCards,
  payerLinks,
  platformFeature,
  platformGroups,
  platformOverview,
  providerGroups,
  providerEntries,
  type MenuId,
  type NavEntry,
} from "./content";

type PanelProps = { menu: MenuId; onNavigate: () => void };

function EntryLink({
  entry,
  onNavigate,
  onHighlight,
  desktop = false,
  className = "nav-entry",
  children,
}: {
  entry: NavEntry;
  onNavigate: () => void;
  onHighlight?: () => void;
  desktop?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const pathname = usePathname();
  const Icon = entry.icon;
  const link = (
    <Link
      href={entry.href}
      className={className}
      aria-current={pathname === entry.href ? "page" : undefined}
      onNavigate={onNavigate}
      onFocus={onHighlight}
      onPointerEnter={onHighlight}
    >
      {children ?? (
        <>
          <span className="nav-entry-icon">
            <Icon size={14} aria-hidden="true" />
          </span>
          <span>
            <span className="nav-entry-title">{entry.title}</span>
            <span className="nav-entry-detail">{entry.detail}</span>
          </span>
        </>
      )}
    </Link>
  );
  return desktop ? <Menu.Link asChild>{link}</Menu.Link> : link;
}

function WorkflowDrawing({ entry }: { entry: NavEntry & { steps: string[] } }) {
  const Icon = entry.icon;
  return (
    <div className="nav-drawing" aria-hidden="true">
      <span className="nav-drawing-icon">
        <Icon size={20} strokeWidth={1.6} />
      </span>
      {entry.steps.map((step, index) => (
        <div key={step} className="nav-drawing-step">
          {index > 0 && <ArrowDown size={13} />}
          <span>{step}</span>
        </div>
      ))}
    </div>
  );
}

function ProviderPanel({ onNavigate }: Pick<PanelProps, "onNavigate">) {
  const stage = useRef<HTMLDivElement>(null);
  const active = useRef(0);

  useLayoutEffect(() => {
    const layers = Array.from(stage.current!.children);
    return () => gsap.killTweensOf(layers);
  }, []);

  function highlight(index: number) {
    if (!stage.current || active.current === index) return;
    active.current = index;
    gsap.to(Array.from(stage.current.children), {
      opacity: (i: number) => Number(i === index),
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  return (
    <div className="nav-columns">
      <div
        className="nav-provider-list nav-dim-group"
        onPointerLeave={() => highlight(0)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) highlight(0);
        }}
      >
        <div className="nav-provider-overview">
          <EntryLink
            entry={providerEntries[0]}
            desktop
            onNavigate={onNavigate}
            onHighlight={() => highlight(0)}
          />
        </div>
        {providerGroups.map((group) => (
          <div key={group.label} className="nav-platform-list">
            <p className="nav-group-label">{group.label}</p>
            {group.entries.map((entry) => (
              <EntryLink
                key={entry.href}
                entry={entry}
                desktop
                onNavigate={onNavigate}
                onHighlight={() => highlight(providerEntries.indexOf(entry))}
              />
            ))}
          </div>
        ))}
      </div>
      <div ref={stage} className="nav-image-stage" aria-hidden="true">
        {providerEntries.map((entry) => (
          <div key={entry.href} className="nav-product-image">
            <WorkflowDrawing entry={entry} />
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({
  entry,
  onNavigate,
}: {
  entry: NavEntry & { steps: string[] };
  onNavigate: () => void;
}) {
  return (
    <EntryLink
      entry={entry}
      desktop
      className="nav-feature"
      onNavigate={onNavigate}
    >
      <WorkflowDrawing entry={entry} />
      <span className="nav-feature-caption">
        <span>
          <strong>{entry.title}</strong>
          <span>{entry.detail}</span>
        </span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    </EntryLink>
  );
}

function PayerPanel({ onNavigate }: Pick<PanelProps, "onNavigate">) {
  return (
    <>
      <div className="nav-columns">
        {payerCards.map((entry) => (
          <FeatureCard key={entry.href} entry={entry} onNavigate={onNavigate} />
        ))}
      </div>
      <div className="nav-secondary-links nav-dim-group">
        {payerLinks.map((entry) => (
          <EntryLink
            key={entry.href}
            entry={entry}
            desktop
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </>
  );
}

function PlatformPanel({ onNavigate }: Pick<PanelProps, "onNavigate">) {
  return (
    <div className="nav-platform-grid">
      {platformGroups.map((group) => (
        <div key={group.label} className="nav-platform-list nav-dim-group">
          {group.label === "Products" && (
            <EntryLink
              entry={platformOverview}
              desktop
              onNavigate={onNavigate}
            />
          )}
          <p className="nav-group-label">{group.label}</p>
          {group.entries.map((entry) => (
            <EntryLink
              key={entry.href}
              entry={entry}
              desktop
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ))}
      <FeatureCard entry={platformFeature} onNavigate={onNavigate} />
    </div>
  );
}

const desktopPanels = {
  providers: ProviderPanel,
  payers: PayerPanel,
  platform: PlatformPanel,
};

export function DesktopPanel({ menu, onNavigate }: PanelProps) {
  const content = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const panel = content.current!;
    // Reveal whole columns and cards so a link and its description arrive together.
    const groups = panel.querySelectorAll(
      ".nav-provider-overview, .nav-platform-list, .nav-image-stage, .nav-feature, .nav-secondary-links",
    );
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        groups,
        { opacity: 0, y: 5 },
        {
          opacity: 1,
          y: 0,
          delay: 0.03,
          stagger: 0.028,
          duration: 0.26,
          ease: "power2.out",
          clearProps: "opacity,transform",
        },
      );
    });
    return () => media.revert();
  }, []);
  const Panel = desktopPanels[menu];
  return (
    <div ref={content} className="site-frame nav-panel">
      <Panel onNavigate={onNavigate} />
    </div>
  );
}

export function MobilePanel({ menu, onNavigate }: PanelProps) {
  function links(entries: NavEntry[]) {
    return entries.map((entry) => (
      <EntryLink key={entry.href} entry={entry} onNavigate={onNavigate} />
    ));
  }
  if (menu === "payers") return links(menuEntries.payers);
  const groups = menu === "providers" ? providerGroups : platformGroups;
  return (
    <>
      {links([menuEntries[menu][0]])}
      {groups.map((group) => (
        <div key={group.label} className="nav-mobile-group">
          <p className="nav-group-label">{group.label}</p>
          {links(group.entries)}
        </div>
      ))}
      {menu === "platform" && links([platformFeature])}
    </>
  );
}
