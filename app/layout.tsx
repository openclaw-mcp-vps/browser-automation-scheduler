import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Browser Automation Scheduler",
  description: "Schedule and monitor browser automation tasks. Run Puppeteer and Playwright scripts on a schedule, monitor execution, and get alerts on failures with screenshot debugging."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4cbf63d2-9b7c-433f-9b11-564aa663ea1d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
