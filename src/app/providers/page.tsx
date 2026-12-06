import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "For Providers | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="For providers"
      action={{ href: "/demo#providers", label: "Book a provider demo" }}
      sections={[
        {
          id: "referral-intake",
          title: "Referral intake",
          body: "An intake coordinator needs to know who referred the patient, why they need a visit, and which details are missing before scheduling.",
        },
        {
          id: "appointments",
          title: "Appointment scheduling",
          body: "A patient may need to book, confirm, or move a visit. Give the scheduling team a clear record of the request and its outcome.",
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
      ]}
    >
      For practices, medical groups, and other organizations that deliver care.
      Explore the work your coordinators, field staff, and clinicians share
      before, during, and after a patient visit.
    </SitemapPage>
  );
}
