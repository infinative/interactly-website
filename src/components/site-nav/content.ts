import {
  Activity,
  ArrowRightLeft,
  Building2,
  CalendarCheck,
  ClipboardList,
  ContactRound,
  FileCheck2,
  GitBranch,
  HeartHandshake,
  Hospital,
  House,
  ListChecks,
  MessagesSquare,
  Network,
  Route,
  ShieldCheck,
  Stethoscope,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const menus = [
  { id: "providers", title: "For Providers" },
  { id: "payers", title: "For Payers" },
  { id: "platform", title: "Platform" },
] as const;

export type MenuId = (typeof menus)[number]["id"];

export type NavEntry = {
  title: string;
  href: string;
  detail: string;
  icon: LucideIcon;
};

type IllustratedEntry = NavEntry & { steps: string[] };

const providerOverview: IllustratedEntry = {
  title: "Provider overview",
  href: "/providers",
  detail: "Explore the work of practices and care delivery teams.",
  icon: Hospital,
  steps: ["Referral intake", "Visit preparation", "Patient follow-up"],
};

export const referralIntake: IllustratedEntry = {
  title: "Referral intake",
  href: "/providers#referral-intake",
  detail: "Get a referral ready for the receiving team.",
  icon: ClipboardList,
  steps: [
    "Receive the referral",
    "Check for missing details",
    "Route to intake",
  ],
};

export const visitPreparation: IllustratedEntry = {
  title: "Visit preparation",
  href: "/providers#visit-preparation",
  detail: "Bring the right patient context into the next visit.",
  icon: ListChecks,
  steps: [
    "Review the referral",
    "Read recent notes",
    "Prepare for the visit",
  ],
};

export const providerGroups = [
  {
    label: "Before the visit",
    entries: [
      referralIntake,
      {
        title: "Appointment scheduling",
        href: "/providers#appointments",
        detail: "Coordinate bookings, changes, and confirmations.",
        icon: CalendarCheck,
        steps: [
          "Receive a request",
          "Confirm the visit",
          "Update the schedule",
        ],
      },
      visitPreparation,
    ],
  },
  {
    label: "During and after the visit",
    entries: [
      {
        title: "Field visits",
        href: "/providers#field-visits",
        detail: "Support staff while they’re with the patient.",
        icon: House,
        steps: ["Open the visit", "Find team guidance", "Review visit notes"],
      },
      {
        title: "Clinical handoffs",
        href: "/providers#clinical-handoffs",
        detail: "Give the next person the question and its context.",
        icon: Stethoscope,
        steps: [
          "Identify the question",
          "Gather the context",
          "Hand off to a clinician",
        ],
      },
      {
        title: "Patient follow-up",
        href: "/providers#follow-up",
        detail: "Keep the care team involved between visits.",
        icon: HeartHandshake,
        steps: ["Check in", "Review the response", "Assign the next step"],
      },
    ],
  },
] satisfies { label: string; entries: IllustratedEntry[] }[];

export const providerEntries = [
  providerOverview,
  ...providerGroups.flatMap((group) => group.entries),
];

export const payerCards: IllustratedEntry[] = [
  {
    title: "Health plan overview",
    href: "/health-plans",
    detail: "Explore the health plan and member services path.",
    icon: Building2,
    steps: ["Health plan", "Member services"],
  },
  {
    title: "Member services",
    href: "/health-plans#member-services",
    detail: "Start with the questions members bring to their plan.",
    icon: MessagesSquare,
    steps: ["Member question", "Plan representative"],
  },
];

export const payerLinks: NavEntry[] = [
  {
    title: "Benefits questions",
    href: "/health-plans#benefits",
    detail: "Help members understand their coverage.",
    icon: ShieldCheck,
  },
  {
    title: "Specialist handoffs",
    href: "/health-plans#handoffs",
    detail: "Identify when a specialist should step in.",
    icon: ContactRound,
  },
  {
    title: "How it works",
    href: "/platform",
    detail: "See how your team defines a workflow.",
    icon: Route,
  },
  {
    title: "Discuss a payer workflow",
    href: "/demo#payers",
    detail: "Bring a member services example to a walkthrough.",
    icon: CalendarCheck,
  },
];

export const platformOverview: NavEntry = {
  title: "How it works",
  href: "/platform",
  detail: "Follow a request through the platform.",
  icon: Route,
};

export const platformProducts = [
  {
    title: "Workflow Builder",
    href: "/platform/workflow-builder",
    detail: "Design the steps agents and staff follow.",
    icon: Workflow,
    example: "Set the rules for an appointment change. An agent can update a routine booking and pass a patient’s clinical question to the right person.",
  },
  {
    title: "Pulse",
    href: "/platform/pulse",
    detail: "Prepare for visits, find answers, and review notes.",
    icon: Activity,
    example: "Before a home visit, review the patient’s history. During the visit, look up your team’s guidance. Afterward, review and document the notes.",
  },
  {
    title: "Agents of Care",
    href: "/platform/agents-of-care",
    detail: "Meet the agents working alongside your care team.",
    icon: HeartHandshake,
    example: "Coordinate referrals, prepare for visits, and follow up with patients, with your team in control.",
  },
] satisfies (NavEntry & { example: string })[];

export const platformGroups = [
  {
    label: "Products",
    entries: platformProducts,
  },
  {
    label: "Inside a workflow",
    entries: [
      {
        title: "Triggers and rules",
        href: "/platform#rules",
        detail: "Choose what starts the work.",
        icon: GitBranch,
      },
      {
        title: "Staff handoffs",
        href: "/platform#staff-handoffs",
        detail: "Decide who takes over and when.",
        icon: ArrowRightLeft,
      },
      {
        title: "Record updates",
        href: "/platform#record-updates",
        detail: "Put the result where staff will see it.",
        icon: FileCheck2,
      },
    ],
  },
] satisfies { label: string; entries: NavEntry[] }[];

export const platformFeature: IllustratedEntry = {
  title: "Inside an appointment workflow",
  href: "/platform#appointment-request",
  detail: "Walk through a scheduling change from request to updated record.",
  icon: Network,
  steps: ["Patient request", "Scheduling change", "Updated record"],
};

export const menuEntries = {
  providers: providerEntries,
  payers: [...payerCards, ...payerLinks],
  platform: [
    platformOverview,
    ...platformGroups.flatMap((group) => group.entries),
    platformFeature,
  ],
} satisfies Record<MenuId, NavEntry[]>;

export const demoLink = { title: "Book a demo", href: "/demo" };
