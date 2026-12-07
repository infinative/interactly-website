import { ReferralDesk } from "./referral-desk";
import { providerGroups } from "@/components/site-nav/content";
import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "For Providers | Interactly" };

const workflowSteps = new Map(
  providerGroups.flatMap(({ entries }) => entries.map(({ href, steps }) => [href, steps] as const)),
);

export default function Page() {
  return (
    <SitemapPage
      title="For providers"
      action={{ href: "/demo#providers", label: "Book a provider demo" }}
      sections={[
        {
          id: "referral-intake",
          title: "Referral intake",
          body: (
            <>
              <p>An intake coordinator needs to know who referred the patient, why they need a visit, and which details are missing before scheduling.</p>
              <ReferralDesk />
            </>
          ),
        },
        {
          id: "appointments",
          title: "Appointment scheduling",
          body: (
            <>
              <p>A patient may need to book, confirm, or move a visit. Give the scheduling team a clear record of the request and its outcome.</p>
              <p className="mt-3">
                Capital Nephrology reported an appointment no-show rate of about
                15% in January 2026 and 6.6% for June 8–19, 2026.{" "}
                <a className="text-foreground underline underline-offset-4" href="https://www.interactly.ai/case-studies/capital-nephrology-no-show-reduction">
                  Read the Capital Nephrology story
                </a>
              </p>
            </>
          ),
          link: {
            href: "/platform#appointment-request",
            label: "Follow an appointment request",
          },
        },
        {
          id: "visit-preparation",
          title: "Visit preparation",
          body: "Bring together the reason for the visit, recent conversations, and open questions so the person seeing the patient knows where to start.",
        },
        {
          id: "field-visits",
          title: "Field visits",
          body: "Field staff need access to the patient’s history and their organization’s guidance during a visit, plus a place to review their notes afterward.",
          link: { href: "/platform/pulse", label: "Explore Pulse" },
        },
        {
          id: "clinical-handoffs",
          title: "Clinical handoffs",
          body: "When a question needs clinical judgment, give the clinician the patient’s question, the relevant context, and the steps already taken.",
        },
        {
          id: "follow-up",
          title: "Patient follow-up",
          body: "After a visit, decide what the team needs to check, who will review the patient’s response, and who owns the next step.",
        },
      ].map((section) => ({ ...section, steps: workflowSteps.get(`/providers#${section.id}`) }))}
    >
      For practices, medical groups, and other organizations that deliver care.
      Explore the work your coordinators, field staff, and clinicians share
      before, during, and after a patient visit.
    </SitemapPage>
  );
}
