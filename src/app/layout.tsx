import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SiteNavbar } from "@/components/site-nav/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

const headline = "Build the systems your care team runs on.";
const description =
  "Coordinate referrals, prepare for visits, and follow up with patients. Your team decides what an AI agent can handle and when staff take over.";

export const metadata: Metadata = {
  metadataBase: new URL("https://infinative.github.io/interactly-website/"),
  title: "Interactly | AI workflows for care teams",
  description,
  openGraph: {
    type: "website",
    siteName: "Interactly",
    title: headline,
    description,
    images: [{ url: "/interactly-social.jpg", alt: `Interactly. ${headline}` }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="data-theme" storageKey="interactly-appearance" defaultTheme="system" enableSystem>
          <SiteShell navbar={<SiteNavbar />} footer={<SiteFooter />}>
            {children}
          </SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
