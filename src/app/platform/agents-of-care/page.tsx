import type { Metadata } from "next";
import localFont from "next/font/local";
import { AgentsLanding } from "@/app/agents/landing/experience";

const display = localFont({
  src: [
    {
      path: "../../../../public/agents/reference/aeonik-regular.woff2",
      weight: "400",
    },
    {
      path: "../../../../public/agents/reference/aeonik-medium.woff2",
      weight: "500",
    },
  ],
  variable: "--agents-display",
  display: "swap",
});
const text = localFont({
  src: [
    {
      path: "../../../../public/agents/reference/inter-latin-400-normal-C38fXH4l.woff2",
      weight: "400",
    },
    {
      path: "../../../../public/agents/reference/inter-latin-500-normal-Cerq10X2.woff2",
      weight: "500",
    },
  ],
  variable: "--agents-text",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Agents of Care | Interactly",
  description:
    "Meet the Interactly agents. Coordinate referrals, prepare for visits and follow up with patients, with your team in control.",
  alternates: {
    canonical: `${process.env.PAGES_BASE_PATH ?? ""}/platform/agents-of-care/`,
  },
  openGraph: {
    title: "Agents of Care | Interactly",
    description: "Meet the agents working alongside your care team.",
  },
};
export default function AgentsOfCarePage() {
  return (
    <AgentsLanding
      className={`${display.variable} ${text.variable}`}
      assetBase={`${process.env.PAGES_BASE_PATH ?? ""}/agents/reference`}
    />
  );
}
