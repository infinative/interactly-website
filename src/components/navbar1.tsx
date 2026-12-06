"use client";

// Adapted from Shadcnblocks Navbar 1: https://www.shadcnblocks.com/block/navbar1
import { BookOpen, Layers2, Menu, MousePointer2, TextCursorInput } from "lucide-react";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const components = [
  { title: "Button", description: "Actions and links", icon: MousePointer2, url: "https://ui.shadcn.com/docs/components/button" },
  { title: "Card", description: "Grouped content", icon: BookOpen, url: "https://ui.shadcn.com/docs/components/card" },
  { title: "Input", description: "Text fields and forms", icon: TextCursorInput, url: "https://ui.shadcn.com/docs/components/input" },
];

const typographyUrl = "https://vercel.com/font";
const blocksUrl = "https://www.shadcnblocks.com/blocks/navbar";
const sourceUrl = "https://www.shadcnblocks.com/block/navbar1";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
      <Layers2 className="size-6" aria-hidden="true" />
      Interactly
    </Link>
  );
}

function BlockLinks() {
  return (
    <>
      <Button variant="outline" size="sm" nativeButton={false} render={<a href={blocksUrl} />}>
        Browse navbars
      </Button>
      <Button size="sm" nativeButton={false} render={<a href={sourceUrl} />}>
        View original
      </Button>
    </>
  );
}

function ComponentLabel({ item }: { item: (typeof components)[number] }) {
  return (
    <>
      <item.icon className="size-5 shrink-0" aria-hidden="true" />
      <span>
        <span className="block text-sm font-semibold">{item.title}</span>
        <span className="block text-sm text-muted-foreground">{item.description}</span>
      </span>
    </>
  );
}

export function Navbar1() {
  return (
    <header className="border-b bg-background py-4">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="hidden items-center justify-between lg:flex">
          <div className="flex items-center gap-6">
            <Brand />
            <NavigationMenu aria-label="Main navigation">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#preview">Preview</NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                  <NavigationMenuContent className="w-64">
                    {components.map((item) => (
                      <NavigationMenuLink key={item.title} href={item.url} className="gap-4 p-3">
                        <ComponentLabel item={item} />
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href={typographyUrl}>Typography</NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="flex gap-2"><BlockLinks /></div>
        </div>

        <div className="flex items-center justify-between lg:hidden">
          <Brand />
          <Sheet>
            <SheetTrigger aria-label="Open navigation" render={<Button variant="outline" size="icon" />}>
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
              <SheetHeader><SheetTitle>Interactly</SheetTitle></SheetHeader>
              <nav aria-label="Main navigation" className="flex flex-col gap-6 px-4">
                <SheetClose nativeButton={false} render={<a href="#preview" className="font-semibold" />}>
                  Preview
                </SheetClose>
                <Accordion>
                  <AccordionItem value="components" className="border-b-0">
                    <AccordionTrigger className="py-0 font-semibold">Components</AccordionTrigger>
                    <AccordionContent className="mt-2">
                      {components.map((item) => (
                        <a key={item.title} href={item.url} className="flex items-center gap-4 rounded-md p-3 hover:bg-muted">
                          <ComponentLabel item={item} />
                        </a>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                <a href={typographyUrl} className="font-semibold">Typography</a>
                <div className="flex flex-col gap-3"><BlockLinks /></div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
