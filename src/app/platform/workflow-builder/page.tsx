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
      sections={[
        {
          id: "appointment-change",
          title: "Route an appointment change",
          body: (
            <dl className="grid gap-4">
              <div>
                <dt className="font-medium text-foreground">Scheduling request</dt>
                <dd>The agent updates the visit time and records the change for the front desk.</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Clinical question</dt>
                <dd>A clinician receives the question along with the patient’s conversation and any scheduling changes.</dd>
              </div>
            </dl>
          ),
        },
      ]}
    >
      Define what starts the work, what an AI agent can do, and when a person
      takes over. Use your team’s rules to connect each step to the next.
    </SitemapPage>
  );
}
