"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import * as Menu from "@radix-ui/react-navigation-menu";
import {
  ChevronDown,
  ChevronRight,
  Layers2,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { demoLink, menus } from "./content";
import { DesktopPanel, MobilePanel } from "./panels";
import "./site-navbar.css";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      aria-label="Interactly home"
      className="nav-brand"
      onClick={onClick}
    >
      <Layers2 size={26} strokeWidth={1.8} aria-hidden="true" />
      <span>Interactly</span>
    </Link>
  );
}

function DemoLink({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Link href={demoLink.href} className={cn(buttonVariants({ variant: "outline", size: "marketing", className: "nav-demo" }))} onNavigate={onNavigate}>
      {demoLink.title} <ChevronRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function SiteNavbar() {
  const [section, setSection] = useState("");
  const [mountedSections, setMountedSections] = useState<string[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileBar = useRef<HTMLDivElement>(null);
  const clickedTrigger = useRef("");
  const hoverTimer = useRef<number | undefined>(undefined);

  function cancelHoverTimer() {
    window.clearTimeout(hoverTimer.current);
  }

  function changeSection(next: string) {
    cancelHoverTimer();
    if (clickedTrigger.current !== next) clickedTrigger.current = "";
    if (next) {
      setMountedSections((current) =>
        current.includes(next) ? current : [...current, next],
      );
    } else {
      setMountedSections([]);
    }
    setSection(next);
  }

  function hoverSection(id: string) {
    cancelHoverTimer();
    if (section !== id) {
      hoverTimer.current = window.setTimeout(() => changeSection(id), 90);
    }
  }

  useEffect(() => {
    const bar = mobileBar.current!;
    let mobileVisible = bar.getClientRects().length > 0;
    function resetNavigation() {
      cancelHoverTimer();
      clickedTrigger.current = "";
      setSection("");
      setMountedSections([]);
      setMobileOpen(false);
    }
    const layoutObserver = new ResizeObserver(() => {
      const visible = bar.getClientRects().length > 0;
      if (visible !== mobileVisible) {
        mobileVisible = visible;
        resetNavigation();
      }
    });
    layoutObserver.observe(bar);
    window.addEventListener("popstate", resetNavigation);
    return () => {
      cancelHoverTimer();
      layoutObserver.disconnect();
      window.removeEventListener("popstate", resetNavigation);
    };
  }, []);

  return (
    <header className="site-navbar">
      <Menu.Root
        className="nav-desktop"
        aria-label="Main navigation"
        activationMode="manual"
        value={section}
        onValueChange={changeSection}
        onKeyDownCapture={(event) => {
          if (event.key === "Escape") cancelHoverTimer();
        }}
        onPointerEnter={cancelHoverTimer}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          cancelHoverTimer();
          hoverTimer.current = window.setTimeout(() => changeSection(""), 150);
        }}
      >
        <div className="site-frame nav-bar">
          <Brand onClick={() => changeSection("")} />
          <Menu.List className="nav-links">
            {menus.map(({ id, title }) => (
              <Menu.Item key={id} value={id}>
                <Menu.Trigger
                  className="nav-control"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") hoverSection(id);
                  }}
                  onPointerLeave={cancelHoverTimer}
                  onClick={(event) => {
                    cancelHoverTimer();
                    if (event.detail === 0) return;
                    // A first pointer click confirms a menu already opened by hover.
                    if (section === id && clickedTrigger.current !== id) {
                      event.preventDefault();
                    }
                    clickedTrigger.current = id;
                  }}
                >
                  {title} <ChevronDown size={12} aria-hidden="true" />
                </Menu.Trigger>
                <Menu.Content
                  className="nav-menu-content"
                  inert={section !== id}
                  forceMount={mountedSections.includes(id) || undefined}
                  onEscapeKeyDown={(event) => {
                    // During a reversal Radix may deliver Escape to the fading layer.
                    if (event.target instanceof Element) {
                      const triggerId = event.target
                        .closest(".nav-menu-content")
                        ?.getAttribute("aria-labelledby");
                      if (triggerId) document.getElementById(triggerId)?.focus();
                    }
                  }}
                  onAnimationEnd={(event) => {
                    if (
                      event.target === event.currentTarget &&
                      event.animationName === "nav-panel-exit" &&
                      section !== id
                    ) {
                      setMountedSections((current) =>
                        current.filter((value) => value !== id),
                      );
                    }
                  }}
                >
                  <DesktopPanel menu={id} onNavigate={() => changeSection("")} />
                </Menu.Content>
              </Menu.Item>
            ))}
          </Menu.List>
          <DemoLink onNavigate={() => changeSection("")} />
        </div>
        <div className="nav-viewport-wrap">
          <Menu.Viewport className="nav-viewport" />
        </div>
      </Menu.Root>

      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <div ref={mobileBar} className="site-frame nav-mobile-bar">
          <Brand />
          <Dialog.Trigger className="nav-toggle" aria-label="Open navigation">
            <MenuIcon size={20} aria-hidden="true" />
          </Dialog.Trigger>
        </div>
        <Dialog.Portal>
          <Dialog.Overlay className="nav-sheet-overlay" />
          <Dialog.Content className="nav-sheet" aria-describedby={undefined}>
            <Dialog.Title className="sr-only">Mobile Navigation</Dialog.Title>
            <div className="site-frame nav-mobile-bar">
              <Brand onClick={() => setMobileOpen(false)} />
              <Dialog.Close
                className="nav-toggle"
                aria-label="Close navigation"
              >
                <X size={20} aria-hidden="true" />
              </Dialog.Close>
            </div>
            <nav className="site-frame nav-sheet-links" aria-label="Mobile navigation">
              <Accordion.Root type="multiple">
                {menus.map(({ id, title }) => (
                  <Accordion.Item
                    key={id}
                    value={id}
                    className="nav-accordion-item"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="nav-accordion-trigger">
                        {title} <ChevronDown size={16} aria-hidden="true" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="nav-accordion-content">
                      <div className="nav-mobile-entries">
                        <MobilePanel
                          menu={id}
                          onNavigate={() => setMobileOpen(false)}
                        />
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
              <DemoLink onNavigate={() => setMobileOpen(false)} />
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
