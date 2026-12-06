import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "Book a demo | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="Which workflow would you like to see?"
      sections={[
        {
          id: "providers",
          title: "For provider teams",
          body: "Choose a referral, visit, or follow-up your team handles regularly. Use it to discuss the steps an agent could handle and where a coordinator or clinician would take over.",
          link: { href: "/providers", label: "Explore provider workflows" },
        },
        {
          id: "payers",
          title: "For health plans",
          body: "Bring a recurring member question to the conversation. Who handles it today, where does it change hands, and how do you know it has been resolved?",
          link: {
            href: "/health-plans",
            label: "Explore the health plan path",
          },
        },
      ]}
    >
      Start with an example from your team. We’ll use it to map who owns each
      step and where the result should go.
    </SitemapPage>
  );
}
