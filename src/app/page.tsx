import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { demoLink } from "@/components/site-nav/content";

export default function Home() {
  return (
    <main id="preview" className="flex-1">
      <section
        aria-labelledby="home-title"
        className="border-y border-[#dee7e2] bg-[#f2f6f3]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:py-28">
          <h1
            id="home-title"
            className="max-w-[17ch] text-balance text-[clamp(2.8rem,5.7vw,5.25rem)] leading-[1.02] font-medium tracking-[-.065em] text-[#173b33]"
          >
            Build the systems your care team runs on.
          </h1>
          <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-[#38534a] sm:text-xl">
            With Interactly, your team builds workflows for referral intake,
            visit preparation, and follow-up. You decide which steps an AI agent
            handles and when a coordinator or clinician takes over.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={demoLink.href}
              className={buttonVariants({ size: "lg" })}
            >
              {demoLink.title}
            </Link>
            <Link
              href="/platform"
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              See how it works <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
