import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Auto-Classifier — Auto-categorize commits into user-facing changelogs",
  description: "Analyzes git commits and auto-generates user-facing changelogs. Classifies features, fixes, and breaking changes. Built for product managers, engineering teams, and SaaS companies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="30ffabbb-0bd1-424f-96b1-ee0c8631c9dc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
