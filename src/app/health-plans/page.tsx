import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "For Payers | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="For payers"
      action={{ href: "/demo#payers", label: "Discuss a payer workflow" }}
      sections={[
        {
          id: "member-services",
          title: "Member services",
          body: "Start with a question a member brings to the plan. Who can answer it, and who owns the request if it needs review?",
        },
        {
          id: "benefits",
          title: "Benefits questions",
          body: "A member wants to understand what their plan covers. Identify the plan information a representative needs to explain the answer.",
        },
        {
          id: "handoffs",
          title: "Specialist handoffs",
          body: "When a coverage question needs a specialist, identify the information that should travel with the request so the member can pick up where they left off.",
        },
      ]}
    >
      For health plans and insurers. Explore how your member services team
      handles benefits questions and brings in a specialist when a request needs
      review.
    </SitemapPage>
  );
}
