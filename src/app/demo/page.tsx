import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "Book a demo | Interactly" };

const requestLink = (
  <a
    href="#request-demo"
    className="mt-2 inline-block text-sm font-medium text-foreground underline underline-offset-4"
  >
    Continue to the demo request
  </a>
);

export default function Page() {
  return (
    <SitemapPage
      title="Book a demo"
      action={{
        href: "https://www.interactly.ai/#contact-form",
        label: "Request a demo on Interactly.ai",
      }}
      sections={[
        {
          id: "providers",
          title: "For provider teams",
          body: (
            <>
              <p>
                Choose a referral, visit, or follow-up your team handles regularly.
                Use it to discuss the steps an agent could handle and where a
                coordinator or clinician would take over.
              </p>
              {requestLink}
            </>
          ),
        },
        {
          id: "payers",
          title: "For health plans",
          body: (
            <>
              <p>
                Bring a recurring member question to the conversation. Who handles
                it today, where does it change hands, and how do you know it has
                been resolved?
              </p>
              {requestLink}
            </>
          ),
        },
      ]}
    >
      <p
        id="request-demo"
        tabIndex={-1}
        className="scroll-mt-(--site-header-height)"
      >
        Bring a workflow your team handles regularly. On Interactly.ai, select
        “Let’s talk” to open the demo form.
      </p>
    </SitemapPage>
  );
}
