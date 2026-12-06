import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "Workflow Builder | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="Workflow Builder"
      action={{
        href: "/platform#appointment-request",
        label: "Explore an example workflow",
      }}
    >
      Define what starts the work, what an AI agent can do, and when a person
      takes over. Use your team’s rules to connect each step to the next.
    </SitemapPage>
  );
}
