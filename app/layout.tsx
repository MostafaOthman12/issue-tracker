import "@radix-ui/themes/styles.css";
import type { Metadata } from "next";
import "@/app/globals.css";
import NavBar from "@/app/NavBar";
import { Theme } from "@radix-ui/themes";
import { SessionProvider } from "next-auth/react";
import ReactQuery from "./components/ReactQuery";
import { Analytics } from "@vercel/analytics/next";
const appUrl = (
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Issue Tracker",
    template: "%s | Issue Tracker",
  },
  description:
    "Track, filter, assign, and resolve project issues with real-time dashboards and Markdown support.",
  openGraph: {
    title: "Issue Tracker",
    description:
      "Track, filter, assign, and resolve project issues with real-time dashboards and Markdown support.",
    type: "website",
    siteName: "Issue Tracker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Issue Tracker",
    description:
      "Track, filter, assign, and resolve project issues with real-time dashboards and Markdown support.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: "Inter, 'Helvetica Neue', Arial, sans-serif" }}
      >
        <ReactQuery>
          <SessionProvider>
            <Theme
              accentColor="violet"
              appearance="light"
              grayColor="slate"
              radius="medium"
            >
              <Analytics />
              <NavBar />
              <main className="p-6">{children}</main>
            </Theme>
          </SessionProvider>
        </ReactQuery>
      </body>
    </html>
  );
}
