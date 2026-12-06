import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "Pulse | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="Walk into a home visit with the patient’s history at hand."
      action={{ href: "/demo", label: "See Pulse in a demo" }}
    >
      Pulse gives field staff one place to review patient context, find their
      organization’s guidance, and document a visit.
    </SitemapPage>
  );
}
