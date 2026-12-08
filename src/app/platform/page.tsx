import { SitemapPage } from "@/components/sitemap-page";

export const metadata = { title: "How it works | Interactly" };

export default function Page() {
  return (
    <SitemapPage
      title="Your team decides when an agent acts and when a person steps in."
      sections={[
        {
          id: "workflow-builder",
          title: "Workflow Builder",
          body: "Define what starts a workflow, which steps an agent handles, and who takes over when a request needs review.",
          link: {
            href: "/platform/workflow-builder",
            label: "Explore Workflow Builder",
          },
        },
        {
          id: "pulse",
          title: "Pulse",
          body: "Give the care team one place to prepare for a visit, find guidance, and review notes.",
          link: { href: "/platform/pulse", label: "Explore Pulse" },
        },
        {
          id: "agents-of-care",
          title: "Agents of Care",
          body: "Meet the agents that coordinate referrals, prepare for visits, and follow up with patients, with your team in control.",
          link: {
            href: "/platform/agents-of-care",
            label: "Explore Agents of Care",
          },
        },
        {
          id: "appointment-request",
          title: "Inside an appointment workflow",
          body: "A patient asks to move a visit. A routine change can go to scheduling. If the patient also raises a care question, that part goes to clinical staff.",
        },
        {
          id: "rules",
          title: "Triggers and rules",
          body: "The appointment request starts the workflow. Your team defines which changes the agent can make and which require staff approval.",
        },
        {
          id: "staff-handoffs",
          title: "Staff handoffs",
          body: "Pass the clinical question to the right person with the conversation and the scheduling steps already completed.",
        },
        {
          id: "record-updates",
          title: "Record updates",
          body: "Write the confirmed change back to the connected schedule so the front desk can see the new visit time.",
        },
      ]}
    >
      Workflow Builder is where you design the work. Pulse is where care teams
      prepare, find answers, and document visits. Agents of Care brings the agents
      working alongside your team into view.
    </SitemapPage>
  );
}
