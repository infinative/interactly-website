import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "Pulse | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="Walk into a home visit with the patient’s history at hand."
      action={{ href: "/demo", label: "See Pulse in a demo" }}
      sections={[
        {
          id: "home-visit",
          title: "A home visit with Pulse",
          body: (
            <dl className="grid gap-4">
              <div>
                <dt className="font-medium text-foreground">Before the visit</dt>
                <dd>Review the patient’s recent history and the reason for today’s visit.</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">During the visit</dt>
                <dd>Look up your organization’s guidance while you’re with the patient.</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">After the visit</dt>
                <dd>Review the visit notes while the conversation is fresh.</dd>
              </div>
            </dl>
          ),
        },
      ]}
    >
      Pulse gives field staff one place to review patient context, find their
      organization’s guidance, and document a visit.
    </SitemapPage>
  );
}
